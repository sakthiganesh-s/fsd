// ============================================================
// components/Toast.js - Notification Toast
// ============================================================

import React from 'react';

const Toast = ({ message, visible }) => {
  if (!visible) return null;

  return (
    <div className="toast">
      <div className="toast-icon">✓</div>
      {message}
    </div>
  );
};

export default Toast;
