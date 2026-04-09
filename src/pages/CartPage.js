// ============================================================
// pages/CartPage.js - Shopping Cart Page
// ============================================================

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useCart } from '../context/CartContext';
import './CartPage.css';

const CartPage = () => {
  const navigate = useNavigate();
  const {
    cartItems,
    cartTotal,
    cartCount,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const [checkedOut, setCheckedOut] = useState(false);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [checkoutError, setCheckoutError] = useState('');

  const saveOrderToLocal = (orderPayload) => {
    const orderDate = new Date();
    const deliveryDate = new Date(orderDate);
    deliveryDate.setDate(deliveryDate.getDate() + 3);

    const fallbackOrder = {
      id: Date.now(),
      items: orderPayload.items,
      totalAmount: orderPayload.totalAmount,
      orderDate: orderDate.toISOString(),
      deliveryDate: deliveryDate.toISOString(),
    };

    try {
      const storedOrders = localStorage.getItem('digitalCartOrders');
      const orders = storedOrders ? JSON.parse(storedOrders) : [];
      localStorage.setItem('digitalCartOrders', JSON.stringify([fallbackOrder, ...orders]));
    } catch {
      // If localStorage is unavailable, continue without persisting.
    }
  };

  // Checkout handler
  const handleCheckout = async () => {
    if (cartItems.length === 0 || isPlacingOrder) return;

    setIsPlacingOrder(true);
    setCheckoutError('');

    const shipping = cartTotal >= 100 ? 0 : 9.99;
    const tax = cartTotal * 0.08;
    const orderPayload = {
      items: cartItems,
      totalAmount: Number((cartTotal + shipping + tax).toFixed(2)),
    };

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
      });

      if (!response.ok) {
        throw new Error('Could not save order to backend');
      }
    } catch {
      // Keep demo mode functional when backend is unavailable.
      saveOrderToLocal(orderPayload);
      setCheckoutError('Backend unavailable. Order saved locally for demo tracking.');
    } finally {
      clearCart();
      setCheckedOut(true);
      setIsPlacingOrder(false);
    }
  };

  // ---- Empty Cart View ----
  if (cartItems.length === 0 && !checkedOut) {
    return (
      <div className="cart-page page-transition">
        <Navbar />
        <div className="container">
          <div className="empty-cart page-enter">
            <div className="empty-cart-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Add some products to get started!</p>
            <Link to="/products" className="shop-now-btn">
              Browse Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ---- Checkout Success View ----
  if (checkedOut) {
    return (
      <div className="cart-page page-transition">
        <Navbar />
        <div className="container">
          <div className="checkout-success page-enter">
            <div className="success-icon">🎉</div>
            <h2>Order Placed!</h2>
            <p>Thank you for your purchase. Your items are on the way!</p>
            <p className="demo-note">(This is a demo checkout — no real payment was processed)</p>
            {checkoutError && <p className="demo-note">{checkoutError}</p>}
            <button className="shop-now-btn" onClick={() => navigate('/orders')}>
              View My Orders
            </button>
            <Link to="/products" className="shop-now-btn">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ---- Shipping & Tax calculation (demo) ----
  const shipping = cartTotal >= 100 ? 0 : 9.99; // free shipping over $100
  const tax      = cartTotal * 0.08; // 8% tax
  const grandTotal = cartTotal + shipping + tax;

  return (
    <div className="cart-page page-transition">
      <Navbar />

      <div className="container">
        <div className="cart-header page-enter">
          <h1 className="page-title">Shopping Cart</h1>
          <span className="item-count-label">{cartCount} item{cartCount !== 1 ? 's' : ''}</span>
        </div>

        <div className="cart-layout">
          {/* ---- Left: Cart Items List ---- */}
          <div className="cart-items-panel">
            {/* Clear cart button */}
            <div className="items-header">
              <h3>Your Items</h3>
              <button className="clear-cart-btn" onClick={clearCart}>
                Clear All
              </button>
            </div>

            {/* Each cart item row */}
            <div className="cart-items-list">
              {cartItems.map((item) => (
                <div className="cart-item" key={item.id}>
                  {/* Product thumbnail */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="item-image"
                  />

                  {/* Item details */}
                  <div className="item-details">
                    <div className="item-top">
                      <div>
                        <h4 className="item-name">{item.name}</h4>
                        <span className="item-category">{item.category}</span>
                      </div>
                      {/* Remove button */}
                      <button
                        className="remove-btn"
                        onClick={() => removeFromCart(item.id)}
                        title="Remove item"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="3 6 5 6 21 6"/>
                          <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
                          <path d="M10 11v6M14 11v6"/>
                          <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
                        </svg>
                      </button>
                    </div>

                    <div className="item-bottom">
                      {/* Quantity controls */}
                      <div className="qty-controls">
                        <button
                          className="qty-btn"
                          onClick={() => decreaseQuantity(item.id)}
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="qty-value">{item.quantity}</span>
                        <button
                          className="qty-btn"
                          onClick={() => increaseQuantity(item.id)}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>

                      {/* Line total */}
                      <div className="item-total">
                        ${(item.price * item.quantity).toFixed(2)}
                        {item.quantity > 1 && (
                          <span className="unit-price">${item.price.toFixed(2)} each</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Back to shopping link */}
            <Link to="/products" className="continue-shopping">
              ← Continue Shopping
            </Link>
          </div>

          {/* ---- Right: Order Summary ---- */}
          <div className="order-summary">
            <h3 className="summary-title">Order Summary</h3>

            <div className="summary-lines">
              <div className="summary-line">
                <span>Subtotal ({cartCount} items)</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="summary-line">
                <span>Shipping</span>
                <span className={shipping === 0 ? 'free-text' : ''}>
                  {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="summary-line">
                <span>Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>

              {/* Free shipping nudge */}
              {shipping > 0 && (
                <div className="free-shipping-nudge">
                  🚚 Add ${(100 - cartTotal).toFixed(2)} more for free shipping!
                </div>
              )}
            </div>

            <div className="summary-total">
              <span>Total</span>
              <span>${grandTotal.toFixed(2)}</span>
            </div>

            {/* Checkout Button */}
            <button className="checkout-btn" onClick={handleCheckout} disabled={isPlacingOrder}>
              {isPlacingOrder ? 'Placing Order...' : 'Proceed to Checkout'}
            </button>

            {/* Security note */}
            <p className="security-note">
              🔒 Secure checkout — demo only, no real payment
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
