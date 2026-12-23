import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { apiRequest } from '../api/client';
import { useCart } from '../context/CartContext';
import ShoeImage from '../components/ShoeImage';

export default function ProductDetailsPage({ showToast }) {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    apiRequest(`/products/${id}`)
      .then((data) => {
        setProduct(data);
        if (data.sizes?.length > 0) {
          setSelectedSize(data.sizes[0]);
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = async () => {
    if (!selectedSize) {
      showToast('Please select a shoe size first');
      return;
    }
    setAdding(true);
    try {
      await addToCart(product, selectedSize, quantity);
      showToast(`Added ${product.name} (Size ${selectedSize}) to cart!`);
    } catch (err) {
      showToast(err.message);
    } finally {
      setAdding(false);
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ paddingTop: '40px' }}>
        <p>Loading shoe details...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container" style={{ paddingTop: '40px' }}>
        <div className="alert alert-error">{error || 'Shoe not found'}</div>
        <Link to="/products" className="btn btn-secondary">
          ← Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <div style={{ paddingTop: '24px' }}>
        <Link to="/products" style={{ color: 'var(--text-muted)', fontWeight: 600 }}>
          ← Back to All Shoes
        </Link>
      </div>

      <div className="details-grid">
        <div className="details-image-card">
          <ShoeImage src={product.image} alt={product.name} />
        </div>

        <div className="details-info">
          <div className="product-meta">
            <span>{product.brand}</span>
            <span>{product.category}</span>
          </div>

          <h1>{product.name}</h1>
          <div className="details-price">${Number(product.price).toFixed(2)}</div>
          <p className="details-desc">{product.description}</p>

          <p style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '18px' }}>
            Availability:{' '}
            <span style={{ color: product.stock > 0 ? 'var(--success)' : 'var(--danger)' }}>
              {product.stock > 0 ? `${product.stock} pairs in stock` : 'Out of Stock'}
            </span>
          </p>

          <div>
            <strong>Select Size (US):</strong>
            <div className="size-grid">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  className={`size-btn ${selectedSize === size ? 'selected' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <div className="qty-control">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                -
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => Math.min(product.stock || 10, q + 1))}
              >
                +
              </button>
            </div>

            <button
              type="button"
              className="btn btn-primary btn-lg"
              disabled={product.stock < 1 || adding}
              onClick={handleAddToCart}
            >
              {adding ? 'Adding...' : product.stock < 1 ? 'Out of Stock' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
