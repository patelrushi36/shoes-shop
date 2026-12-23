const express = require('express');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Helper to build a clean cart response with totalPrice
const formatCartResponse = (cart) => {
  const validItems = (cart?.items || []).filter((item) => item.product !== null);
  const totalPrice = validItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const totalItems = validItems.reduce((sum, item) => sum + item.quantity, 0);

  return {
    items: validItems,
    totalItems,
    totalPrice: Number(totalPrice.toFixed(2)),
  };
};

// GET /api/cart - Get current user's cart
router.get('/', protect, async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if (!cart) {
      return res.json({ items: [], totalItems: 0, totalPrice: 0 });
    }
    res.json(formatCartResponse(cart));
  } catch (error) {
    next(error);
  }
});

// POST /api/cart - Add item to cart
router.post('/', protect, async (req, res, next) => {
  try {
    const { productId, size, quantity = 1 } = req.body;
    if (!productId || !size) {
      res.status(400);
      return next(new Error('Product ID and shoe size are required'));
    }

    const product = await Product.findById(productId);
    if (!product) {
      res.status(404);
      return next(new Error('Shoe product not found'));
    }

    if (product.stock < 1) {
      res.status(400);
      return next(new Error('This shoe is currently out of stock'));
    }

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = new Cart({ user: req.user._id, items: [] });
    }

    const existingItem = cart.items.find(
      (item) => item.product.toString() === productId && item.size === Number(size)
    );

    if (existingItem) {
      existingItem.quantity = Math.min(existingItem.quantity + Number(quantity), product.stock);
    } else {
      cart.items.push({
        product: productId,
        size: Number(size),
        quantity: Math.min(Number(quantity), product.stock),
      });
    }

    await cart.save();
    await cart.populate('items.product');
    res.status(201).json(formatCartResponse(cart));
  } catch (error) {
    next(error);
  }
});

// PUT /api/cart/:itemId - Update cart item quantity
router.put('/:itemId', protect, async (req, res, next) => {
  try {
    const { quantity } = req.body;
    const qty = Number(quantity);

    if (!qty || qty < 1) {
      res.status(400);
      return next(new Error('Quantity must be at least 1'));
    }

    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      res.status(404);
      return next(new Error('Cart not found'));
    }

    const item = cart.items.id(req.params.itemId);
    if (!item) {
      res.status(404);
      return next(new Error('Cart item not found'));
    }

    const product = await Product.findById(item.product);
    if (product && qty > product.stock) {
      res.status(400);
      return next(new Error(`Only ${product.stock} pairs available in stock`));
    }

    item.quantity = qty;
    await cart.save();
    await cart.populate('items.product');
    res.json(formatCartResponse(cart));
  } catch (error) {
    next(error);
  }
});

// DELETE /api/cart/:itemId - Remove item from cart
router.delete('/:itemId', protect, async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      res.status(404);
      return next(new Error('Cart not found'));
    }

    cart.items = cart.items.filter((item) => item._id.toString() !== req.params.itemId);
    await cart.save();
    await cart.populate('items.product');
    res.json(formatCartResponse(cart));
  } catch (error) {
    next(error);
  }
});

// DELETE /api/cart - Clear entire cart
router.delete('/', protect, async (req, res, next) => {
  try {
    await Cart.findOneAndUpdate({ user: req.user._id }, { items: [] });
    res.json({ items: [], totalItems: 0, totalPrice: 0 });
  } catch (error) {
    next(error);
  }
});

// POST /api/cart/checkout - Process checkout and clear cart
router.post('/checkout', protect, async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if (!cart || cart.items.length === 0) {
      res.status(400);
      return next(new Error('Your cart is empty'));
    }

    const summary = formatCartResponse(cart);

    // Decrement product stock safely
    for (const item of cart.items) {
      if (item.product) {
        await Product.findByIdAndUpdate(item.product._id, {
          $inc: { stock: -Math.min(item.quantity, item.product.stock) },
        });
      }
    }

    cart.items = [];
    await cart.save();

    res.json({
      message: 'Order placed successfully! Thank you for shopping with StrideHub.',
      orderSummary: {
        orderId: `ORD-${Date.now().toString().slice(-6)}`,
        totalItems: summary.totalItems,
        totalPrice: summary.totalPrice,
      },
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
