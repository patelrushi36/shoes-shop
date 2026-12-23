import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    setMenuOpen(false);
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand-logo" onClick={() => setMenuOpen(false)}>
          <span className="brand-badge" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3">
              <path d="M4 16l4-8 4 3 4-5 4 10H4z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span>StrideHub</span>
        </Link>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <NavLink to="/" end className="nav-link" onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/products" className="nav-link" onClick={() => setMenuOpen(false)}>
            Products
          </NavLink>
          {user?.role === 'admin' && (
            <NavLink to="/admin" className="nav-link" onClick={() => setMenuOpen(false)}>
              Admin Panel
            </NavLink>
          )}
        </nav>

        <div className="nav-actions">
          <Link to="/cart" className="cart-link" onClick={() => setMenuOpen(false)}>
            <span>Cart</span>
            <span className="cart-count">{cart.totalItems || 0}</span>
          </Link>

          {user ? (
            <>
              <span className="user-pill">Hi, {user.name.split(' ')[0]}</span>
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <Link to="/auth" className="btn btn-primary btn-sm" onClick={() => setMenuOpen(false)}>
              Login
            </Link>
          )}

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}
