const express = require('express');
const Product = require('../models/Product');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

// GET /api/products/filters - Distinct brands & categories for filter UI
router.get('/filters', async (req, res, next) => {
  try {
    const [brands, categories] = await Promise.all([
      Product.distinct('brand'),
      Product.distinct('category'),
    ]);
    res.json({
      brands: brands.sort(),
      categories: categories.sort(),
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/products - List products with search, filter, and sort
router.get('/', async (req, res, next) => {
  try {
    const { search, brand, category, minPrice, maxPrice, sort, featured } = req.query;
    const query = {};

    if (search && search.trim()) {
      query.name = { $regex: search.trim(), $options: 'i' };
    }
    if (brand && brand !== 'All') {
      query.brand = brand;
    }
    if (category && category !== 'All') {
      query.category = category;
    }
    if (featured === 'true') {
      query.featured = true;
    }
    if (minPrice !== undefined && minPrice !== '') {
      query.price = { ...query.price, $gte: Number(minPrice) };
    }
    if (maxPrice !== undefined && maxPrice !== '') {
      query.price = { ...query.price, $lte: Number(maxPrice) };
    }

    let sortOption = { createdAt: -1 };
    if (sort === 'price_asc') sortOption = { price: 1 };
    else if (sort === 'price_desc') sortOption = { price: -1 };
    else if (sort === 'newest') sortOption = { createdAt: -1 };

    const products = await Product.find(query).sort(sortOption);
    res.json(products);
  } catch (error) {
    next(error);
  }
});

// GET /api/products/:id - Get single product details
router.get('/:id', async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      res.status(404);
      return next(new Error('Shoe product not found'));
    }
    res.json(product);
  } catch (error) {
    next(error);
  }
});

// POST /api/products - Create new shoe (Admin only)
router.post('/', protect, adminOnly, async (req, res, next) => {
  try {
    const { name, brand, category, price, description, image, sizes, stock, featured } = req.body;

    if (!name || !brand || !category || price === undefined || !description || !image) {
      res.status(400);
      return next(new Error('Please fill in all required shoe fields'));
    }

    const parsedSizes = Array.isArray(sizes)
      ? sizes.map(Number).filter((n) => !Number.isNaN(n))
      : [7, 8, 9, 10, 11];

    const product = await Product.create({
      name: name.trim(),
      brand: brand.trim(),
      category: category.trim(),
      price: Number(price),
      description: description.trim(),
      image: image.trim(),
      sizes: parsedSizes.length > 0 ? parsedSizes : [7, 8, 9, 10, 11],
      stock: stock !== undefined ? Number(stock) : 20,
      featured: Boolean(featured),
    });

    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
});

// PUT /api/products/:id - Update shoe details or inventory (Admin only)
router.put('/:id', protect, adminOnly, async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      res.status(404);
      return next(new Error('Shoe product not found'));
    }

    const { name, brand, category, price, description, image, sizes, stock, featured } = req.body;

    if (name !== undefined) product.name = name.trim();
    if (brand !== undefined) product.brand = brand.trim();
    if (category !== undefined) product.category = category.trim();
    if (price !== undefined) product.price = Number(price);
    if (description !== undefined) product.description = description.trim();
    if (image !== undefined) product.image = image.trim();
    if (Array.isArray(sizes) && sizes.length > 0) {
      product.sizes = sizes.map(Number).filter((n) => !Number.isNaN(n));
    }
    if (stock !== undefined) product.stock = Number(stock);
    if (featured !== undefined) product.featured = Boolean(featured);

    const updated = await product.save();
    res.json(updated);
  } catch (error) {
    next(error);
  }
});

// DELETE /api/products/:id - Delete shoe (Admin only)
router.delete('/:id', protect, adminOnly, async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      res.status(404);
      return next(new Error('Shoe product not found'));
    }
    await product.deleteOne();
    res.json({ message: 'Shoe product deleted successfully', id: req.params.id });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
