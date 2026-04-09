// ============================================================
// pages/LoginPage.js - Login / Authentication Page
// ============================================================

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './LoginPage.css';

// Demo credentials shown to the user for easy testing
const DEMO_ACCOUNTS = [
  { email: 'alice@college.edu', password: 'password123' },
  { email: 'demo@demo.com',     password: 'demo' },
  { email: 'test@test.com',     password: 'test123' },
];

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  // Form state
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  // Handle form submission
  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    // Basic validation
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    setLoading(true);

    try {
      // ---- Option A: Call real backend API ----
      // Uncomment if backend is running at localhost:5000
      /*
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (data.success) {
        login(data.user);
        navigate('/products');
      } else {
        setError(data.message);
      }
      */

      // ---- Option B: localStorage-only demo (no backend needed) ----
      // Simulates a 600ms network delay for realism
      await new Promise((r) => setTimeout(r, 600));

      // Check demo accounts first
      const demoUser = DEMO_ACCOUNTS.find(
        (u) => u.email === email.toLowerCase() && u.password === password
      );

      // Check registered users from localStorage
      const registeredUsers = JSON.parse(localStorage.getItem('users') || '[]');
      const registeredUser = registeredUsers.find(
        (u) => u.email === email.toLowerCase() && u.password === password
      );

      if (demoUser) {
        // Successful login with demo account
        login({
          name: email.split('@')[0].replace(/\./g, ' '),
          email: email,
        });
        navigate('/products');
      } else if (registeredUser) {
        // Successful login with registered account
        login({
          name: registeredUser.name,
          email: registeredUser.email,
        });
        navigate('/products');
      } else {
        setError('Invalid email or password. Try the demo accounts below.');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Auto-fill a demo account
  const fillDemo = (account) => {
    setEmail(account.email);
    setPassword(account.password);
    setError('');
  };

  return (
    <div className="login-page page-transition">
      {/* Left decorative panel */}
      <div className="login-left">
        <div className="login-brand">
          <div className="brand-icon">🛒</div>
          <h1>Digital Cart</h1>
          <p>Your one-stop shop for everything digital</p>
        </div>
        <div className="login-features">
          <div className="feature-item"><span>✦</span>1000+ Premium Products</div>
          <div className="feature-item"><span>✦</span> Easy Cart Management</div>
          <div className="feature-item"><span>✦</span> Instant Checkout</div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="login-right">
        <div className="login-card page-enter">
          <div className="login-header">
            <h2>Welcome back</h2>
            <p>Sign in to continue shopping</p>
          </div>

          {/* Error message */}
          {error && <div className="login-error">⚠️ {error}</div>}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="login-form">
            <div className="form-group">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
            </div>

            <button
              type="submit"
              className={`login-btn ${loading ? 'loading' : ''}`}
              disabled={loading}
            >
              {loading ? <span className="spinner"></span> : 'Sign In'}
            </button>
          </form>

          {/* Demo Account Shortcuts */}
          <div className="demo-section">
            <div className="demo-label">Quick Demo Login</div>
            <div className="demo-accounts">
              {DEMO_ACCOUNTS.map((acc, i) => (
                <button
                  key={i}
                  className="demo-btn"
                  type="button"
                  onClick={() => fillDemo(acc)}
                >
                  {acc.email}
                </button>
              ))}
            </div>
          </div>

          {/* Link to Signup */}
          <div className="auth-link-section">
            <p>
              Don't have an account?{' '}
              <Link to="/signup" className="auth-link">Sign Up</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
