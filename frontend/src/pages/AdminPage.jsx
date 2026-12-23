import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';
import ShoeImage from '../components/ShoeImage';

const EMPTY_FORM = {
  name: '',
  brand: '',
  category: 'Running',
  price: '',
  stock: '20',
  image: '',
  sizes: '7, 8, 9, 10, 11',
  description: '',
  featured: false,
};

export default function AdminPage({ showToast }) {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const loadProducts = () => {
    setLoading(true);
    apiRequest('/products?sort=newest')
      .then((data) => setProducts(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadProducts();
  }, []);

  if (!user || user.role !== 'admin') {
    return (
      <div className="container" style={{ paddingTop: '48px' }}>
        <div className="empty-state">
          <h2>Admin Access Required</h2>
          <p style={{ color: 'var(--text-muted)', margin: '8px 0 20px' }}>
            Please sign in with an admin account to manage shoe inventory.
          </p>
          <Link to="/auth" className="btn btn-primary">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);

    const payload = {
      name: form.name,
      brand: form.brand,
      category: form.category,
      price: Number(form.price),
      stock: Number(form.stock),
      image: form.image,
      sizes: form.sizes
        .split(',')
        .map((s) => Number(s.trim()))
        .filter((n) => !Number.isNaN(n)),
      description: form.description,
      featured: form.featured,
    };

    try {
      if (editingId) {
        await apiRequest(`/products/${editingId}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        showToast('Shoe updated successfully!');
      } else {
        await apiRequest('/products', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        showToast('New shoe added to store!');
      }
      setForm(EMPTY_FORM);
      setEditingId(null);
      loadProducts();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (shoe) => {
    setEditingId(shoe._id);
    setForm({
      name: shoe.name,
      brand: shoe.brand,
      category: shoe.category,
      price: String(shoe.price),
      stock: String(shoe.stock),
      image: shoe.image,
      sizes: (shoe.sizes || []).join(', '),
      description: shoe.description,
      featured: Boolean(shoe.featured),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}" from inventory?`)) return;
    try {
      await apiRequest(`/products/${id}`, { method: 'DELETE' });
      showToast('Shoe deleted');
      loadProducts();
    } catch (err) {
      showToast(err.message);
    }
  };

  const handleQuickStock = async (shoe, delta) => {
    const nextStock = Math.max(0, shoe.stock + delta);
    try {
      await apiRequest(`/products/${shoe._id}`, {
        method: 'PUT',
        body: JSON.stringify({ stock: nextStock }),
      });
      setProducts((prev) =>
        prev.map((p) => (p._id === shoe._id ? { ...p, stock: nextStock } : p))
      );
    } catch (err) {
      showToast(err.message);
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1>Admin Panel</h1>
        <p>Add new shoes, edit product details, and manage inventory.</p>
      </div>

      <div className="admin-grid">
        {/* Add / Edit Form */}
        <section className="card-panel">
          <h2 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>
            {editingId ? 'Update Shoe' : 'Add New Shoe'}
          </h2>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="shoe-name">Shoe Name</label>
              <input
                id="shoe-name"
                name="name"
                className="input"
                value={form.name}
                onChange={handleChange}
                placeholder="Air Stride Velocity"
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div className="form-field">
                <label htmlFor="shoe-brand">Brand</label>
                <input
                  id="shoe-brand"
                  name="brand"
                  className="input"
                  value={form.brand}
                  onChange={handleChange}
                  placeholder="Nike"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="shoe-category">Category</label>
                <select
                  id="shoe-category"
                  name="category"
                  className="select"
                  value={form.category}
                  onChange={handleChange}
                >
                  <option value="Running">Running</option>
                  <option value="Sneakers">Sneakers</option>
                  <option value="Basketball">Basketball</option>
                  <option value="Casual">Casual</option>
                  <option value="Training">Training</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div className="form-field">
                <label htmlFor="shoe-price">Price ($)</label>
                <input
                  id="shoe-price"
                  name="price"
                  type="number"
                  step="0.01"
                  min="0"
                  className="input"
                  value={form.price}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="shoe-stock">Stock</label>
                <input
                  id="shoe-stock"
                  name="stock"
                  type="number"
                  min="0"
                  className="input"
                  value={form.stock}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="shoe-image">Image URL</label>
              <input
                id="shoe-image"
                name="image"
                className="input"
                value={form.image}
                onChange={handleChange}
                placeholder="https://images.unsplash.com/..."
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="shoe-sizes">Sizes (comma-separated)</label>
              <input
                id="shoe-sizes"
                name="sizes"
                className="input"
                value={form.sizes}
                onChange={handleChange}
                placeholder="7, 8, 9, 10, 11"
              />
            </div>

            <div className="form-field">
              <label htmlFor="shoe-desc">Description</label>
              <textarea
                id="shoe-desc"
                name="description"
                rows="3"
                className="textarea"
                value={form.description}
                onChange={handleChange}
                required
              />
            </div>

            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '0.9rem',
                fontWeight: 600,
                marginBottom: '18px',
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                name="featured"
                checked={form.featured}
                onChange={handleChange}
              />
              Mark as Featured Shoe
            </label>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'Saving...' : editingId ? 'Update Shoe' : 'Add Shoe'}
              </button>
              {editingId && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setEditingId(null);
                    setForm(EMPTY_FORM);
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        {/* Inventory Table */}
        <section className="card-panel">
          <h2 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>
            Product Inventory ({products.length})
          </h2>

          {loading ? (
            <p>Loading inventory...</p>
          ) : (
            <div className="table-wrap">
              <table className="inventory-table">
                <thead>
                  <tr>
                    <th>Shoe</th>
                    <th>Brand</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((shoe) => (
                    <tr key={shoe._id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <ShoeImage src={shoe.image} alt={shoe.name} className="thumb-sm" />
                          <div>
                            <div style={{ fontWeight: 700 }}>{shoe.name}</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                              {shoe.category}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>{shoe.brand}</td>
                      <td>${Number(shoe.price).toFixed(2)}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => handleQuickStock(shoe, -1)}
                          >
                            -
                          </button>
                          <span style={{ minWidth: '24px', textAlign: 'center', fontWeight: 600 }}>
                            {shoe.stock}
                          </span>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => handleQuickStock(shoe, 1)}
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => handleEdit(shoe)}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDelete(shoe._id, shoe.name)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
