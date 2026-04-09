// ============================================================
// context/CartContext.js - Global Cart State (React Context)
// This acts as our "store" - all components can access cart data
// ============================================================

import React, { createContext, useContext, useState, useEffect } from 'react';

// 1. Create the Context object
const CartContext = createContext();

// 2. Create a custom hook for easy access in components
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside CartProvider');
  return context;
};

// 3. CartProvider wraps the app and provides cart state to all children
export const CartProvider = ({ children }) => {

  // Initialize cart from localStorage (persists between page refreshes)
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('digitalCartItems');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Whenever cartItems changes, save to localStorage
  useEffect(() => {
    localStorage.setItem('digitalCartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  // ---- Cart Actions ----

  // Add a product to cart (or increase qty if already there)
  const addToCart = (product) => {
    setCartItems((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        // Already in cart → just bump the quantity
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      // Not in cart → add with quantity 1
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  // Remove a product entirely from cart
  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  };

  // Increase qty of an item by 1
  const increaseQuantity = (productId) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease qty - if it hits 0, remove the item
  const decreaseQuantity = (productId) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Clear all items (used on checkout or logout)
  const clearCart = () => {
    setCartItems([]);
  };

  // ---- Derived Values ----

  // Total number of items (sum of all quantities)
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  // Total price
  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Provide all values and functions to children
  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartTotal,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
