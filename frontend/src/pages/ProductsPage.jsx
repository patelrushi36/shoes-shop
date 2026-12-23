import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { apiRequest } from '../api/client';
import ProductCard from '../components/ProductCard';

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [brand, setBrand] = useState(searchParams.get('brand') || 'All');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest');

  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    apiRequest('/products/filters')
      .then((data) => {
        setBrands(data.brands || []);
        setCategories(data.categories || []);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();
    if (search.trim()) params.set('search', search.trim());
    if (brand !== 'All') params.set('brand', brand);
    if (category !== 'All') params.set('category', category);
    if (maxPrice !== '') params.set('maxPrice', maxPrice);
    if (sort) params.set('sort', sort);

    setSearchParams(params, { replace: true });
    setLoading(true);
    setError('');

    apiRequest(`/products?${params.toString()}`)
      .then((data) => setProducts(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [search, brand, category, maxPrice, sort, setSearchParams]);

  const handleReset = () => {
    setSearch('');
    setBrand('All');
    setCategory('All');
    setMaxPrice('');
    setSort('newest');
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1>All Shoes</h1>
        <p>Search, filter, and sort to find your perfect pair.</p>
      </div>

      {/* Filters & Search Bar */}
      <div className="filters-bar">
        <div className="filter-group">
          <label htmlFor="search-input">Search by Name</label>
          <input
            id="search-input"
            type="text"
            className="input"
            placeholder="e.g. Air Stride, Chuck 70..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="brand-select">Brand</label>
          <select
            id="brand-select"
            className="select"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
          >
            <option value="All">All Brands</option>
            {brands.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="category-select">Category</label>
          <select
            id="category-select"
            className="select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="max-price">Max Price ($)</label>
          <input
            id="max-price"
            type="number"
            min="0"
            className="input"
            placeholder="Any price"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="sort-select">Sort By</label>
          <select
            id="sort-select"
            className="select"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="newest">Newest</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>

        <button type="button" className="btn btn-secondary" onClick={handleReset}>
          Reset
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <p>Loading shoes...</p>
      ) : products.length === 0 ? (
        <div className="empty-state">
          <h3>No shoes matched your filters</h3>
          <p style={{ color: 'var(--text-muted)', margin: '8px 0 16px' }}>
            Try clearing your search or adjusting the price filter.
          </p>
          <button type="button" className="btn btn-primary" onClick={handleReset}>
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="products-grid">
          {products.map((shoe) => (
            <ProductCard key={shoe._id} product={shoe} />
          ))}
        </div>
      )}
    </div>
  );
}
