// ============================================================
// components/Navbar.js - Top Navigation Bar
// ============================================================

import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { cartCount } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Handle logout: clear session and redirect to login
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner container">
        {/* ---- Brand Logo ---- */}
        <Link to="/products" className="navbar-brand">
          <span className="brand-cart-icon">🛒</span>
          <span className="brand-text">Digital Cart</span>
        </Link>

        {/* ---- Right Side Actions ---- */}
        <div className="navbar-actions">
          {/* User greeting */}
          {user && (
            <span className="navbar-greeting">
              Hi, <strong>{user.name || user.email.split('@')[0]}</strong>
            </span>
          )}

          {/* Orders link */}
          <Link
            to="/orders"
            className={`orders-btn ${location.pathname === '/orders' ? 'active' : ''}`}
          >
            My Orders
          </Link>

          {/* Cart Button with item count badge */}
          <Link
            to="/cart"
            className={`cart-btn ${location.pathname === '/cart' ? 'active' : ''}`}
          >
            {/* Shopping bag SVG icon */}
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>

            {/* Badge shows item count — only visible if cart has items */}
            {cartCount > 0 && (
              <span className="cart-badge">{cartCount > 99 ? '99+' : cartCount}</span>
            )}
          </Link>

          {/* Logout Button */}
          <button className="logout-btn" onClick={handleLogout} title="Logout">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            <span>Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
