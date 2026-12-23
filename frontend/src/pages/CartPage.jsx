import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import ShoeImage from '../components/ShoeImage';

export default function CartPage({ showToast }) {
  const { cart, updateQuantity, removeFromCart, checkout } = useCart();
  const [checkingOut, setCheckingOut] = useState(false);
  const [orderConfirmation, setOrderConfirmation] = useState(null);

  const handleCheckout = async () => {
    setCheckingOut(true);
    try {
      const result = await checkout();
      setOrderConfirmation(result);
      showToast('Order placed successfully!');
    } catch (err) {
      showToast(err.message);
    } finally {
      setCheckingOut(false);
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1>Shopping Cart</h1>
        <p>Review your selected shoes before checkout.</p>
      </div>

      {orderConfirmation && (
        <div className="alert alert-success" style={{ marginBottom: '24px' }}>
          <strong>{orderConfirmation.message}</strong> — Order ID:{' '}
          <code>{orderConfirmation.orderSummary.orderId}</code> (
          {orderConfirmation.orderSummary.totalItems} items, $
          {Number(orderConfirmation.orderSummary.totalPrice).toFixed(2)})
        </div>
      )}

      {cart.items.length === 0 ? (
        <div className="empty-state">
          <h3>Your cart is empty</h3>
          <p style={{ color: 'var(--text-muted)', margin: '8px 0 20px' }}>
            Explore our collection and add your favorite shoes.
          </p>
          <Link to="/products" className="btn btn-primary">
            Browse Shoes
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-list">
            {cart.items.map((item) => (
              <div key={item._id} className="cart-item">
                <ShoeImage src={item.product.image} alt={item.product.name} />

                <div>
                  <Link to={`/products/${item.product._id}`}>
                    <h3 style={{ fontSize: '1.08rem', fontWeight: 700 }}>{item.product.name}</h3>
                  </Link>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                    {item.product.brand} • Size US {item.size}
                  </p>
                  <p style={{ fontWeight: 700, marginTop: '6px' }}>
                    ${Number(item.product.price).toFixed(2)} each
                  </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '10px' }}>
                  <div className="qty-control">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => updateQuantity(item._id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => updateQuantity(item._id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => removeFromCart(item._id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <aside className="cart-summary">
            <h2 style={{ fontSize: '1.25rem', marginBottom: '18px' }}>Order Summary</h2>
            <div className="summary-row">
              <span>Items ({cart.totalItems})</span>
              <span>${Number(cart.totalPrice).toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span style={{ color: 'var(--success)', fontWeight: 600 }}>Free</span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <span>${Number(cart.totalPrice).toFixed(2)}</span>
            </div>

            <button
              type="button"
              className="btn btn-primary btn-lg"
              style={{ width: '100%' }}
              disabled={checkingOut}
              onClick={handleCheckout}
            >
              {checkingOut ? 'Processing...' : 'Checkout Now'}
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}
