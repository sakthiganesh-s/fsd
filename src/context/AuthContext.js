// ============================================================
// context/AuthContext.js - Authentication State Management
// ============================================================

import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
};

export const AuthProvider = ({ children }) => {
  // Check localStorage for existing login session
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('digitalCartUser');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // ---- Auth Actions ----

  // Login: save user to state + localStorage
  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('digitalCartUser', JSON.stringify(userData));
  };

  // Logout: clear user from state + localStorage
  const logout = () => {
    setUser(null);
    localStorage.removeItem('digitalCartUser');
    localStorage.removeItem('digitalCartItems'); // also clear cart on logout
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoggedIn: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};
