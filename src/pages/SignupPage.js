// ============================================================
// pages/SignupPage.js - User Registration Page
// ============================================================

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './LoginPage.css';

const SignupPage = () => {
  const navigate = useNavigate();

  // Form state
  const [name, setName]                   = useState('');
  const [email, setEmail]                 = useState('');
  const [password, setPassword]           = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError]                 = useState('');
  const [loading, setLoading]             = useState(false);

  // Handle form submission
  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');

    // Basic validation
    if (!name || !email || !password || !confirmPassword) {
      setError('Please fill in all fields.');
      return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    // Password length validation
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    // Password match validation
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      // Simulates a 600ms network delay for realism
      await new Promise((r) => setTimeout(r, 600));

      // Get existing users from localStorage
      const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');

      // Check if email already exists
      const userExists = existingUsers.find(
        (u) => u.email.toLowerCase() === email.toLowerCase()
      );

      if (userExists) {
        setError('An account with this email already exists.');
        setLoading(false);
        return;
      }

      // Create new user object
      const newUser = {
        name: name.trim(),
        email: email.toLowerCase().trim(),
        password: password,
        createdAt: new Date().toISOString(),
      };

      // Add to users array and save to localStorage
      existingUsers.push(newUser);
      localStorage.setItem('users', JSON.stringify(existingUsers));

      // Show success message
      alert('Account created successfully! Please sign in.');

      // Redirect to login page
      navigate('/login');
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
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
            <h2>Create Account</h2>
            <p>Sign up to start shopping</p>
          </div>

          {/* Error message */}
          {error && <div className="login-error">⚠️ {error}</div>}

          {/* Signup Form */}
          <form onSubmit={handleSignup} className="login-form">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
              />
            </div>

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
                placeholder="At least 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
              />
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                id="confirmPassword"
                type="password"
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
              />
            </div>

            <button
              type="submit"
              className={`login-btn ${loading ? 'loading' : ''}`}
              disabled={loading}
            >
              {loading ? <span className="spinner"></span> : 'Sign Up'}
            </button>
          </form>

          {/* Link to Login */}
          <div className="auth-link-section">
            <p>
              Already have an account?{' '}
              <Link to="/login" className="auth-link">Sign In</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
