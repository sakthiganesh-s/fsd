// ============================================================
// components/ProductCard.js - Individual Product Card
// ============================================================

import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

// Render star rating (e.g., 4.5 → filled + half + empty stars)
const StarRating = ({ rating }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      stars.push(<span key={i} className="star filled">★</span>);
    } else if (i === Math.ceil(rating) && rating % 1 !== 0) {
      stars.push(<span key={i} className="star half">★</span>);
    } else {
      stars.push(<span key={i} className="star empty">★</span>);
    }
  }
  return <div className="star-rating">{stars} <span className="rating-num">({rating})</span></div>;
};

const ProductCard = ({ product }) => {
  const { addToCart, cartItems } = useCart();
  const [added, setAdded] = useState(false); // animation state

  // Check if this product is already in cart
  const cartItem = cartItems.find((item) => item.id === product.id);
  const inCart = !!cartItem;

  const handleAddToCart = () => {
    addToCart(product);
    // Show "Added!" feedback for 1.5 seconds
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="product-card">
      {/* Product Image */}
      <div className="product-image-wrap">
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
          loading="lazy"
        />
        {/* Category badge */}
        <span className="product-category">{product.category}</span>

        {/* "In Cart" indicator */}
        {inCart && (
          <div className="in-cart-badge">
            ✓ {cartItem.quantity} in cart
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-desc">{product.description}</p>
        <StarRating rating={product.rating} />

        <div className="product-footer">
          {/* Price */}
          <div className="product-price">
            <span className="price-symbol">$</span>
            <span className="price-amount">{Number(product.price).toFixed(2)}</span>
          </div>

          {/* Add to Cart Button */}
          <button
            className={`add-btn ${added ? 'added' : ''}`}
            onClick={handleAddToCart}
          >
            {added ? (
              <>
                <span>✓</span> Added!
              </>
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="5" x2="12" y2="19"/>
                  <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
