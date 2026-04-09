import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import './OrdersPage.css';

const formatDateTime = (value) => {
  if (!value) return 'N/A';
  const parsed = new Date(value);
  return parsed.toLocaleString('en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
};

const getOrderStatus = (deliveryDate) => {
  if (!deliveryDate) return 'N/A';
  return new Date() < new Date(deliveryDate) ? 'On the way' : 'Delivered';
};

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch('/api/orders');
        if (!response.ok) throw new Error('Failed to fetch orders');

        const data = await response.json();
        const apiOrders = Array.isArray(data?.orders) ? data.orders : [];
        setOrders(apiOrders);
      } catch {
        try {
          const storedOrders = localStorage.getItem('digitalCartOrders');
          setOrders(storedOrders ? JSON.parse(storedOrders) : []);
        } catch {
          setOrders([]);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div className="orders-page page-transition">
      <Navbar />
      <div className="container">
        <div className="orders-header page-enter">
          <h1 className="page-title">My Orders</h1>
          <p className="orders-subtitle">
            {orders.length} order{orders.length !== 1 ? 's' : ''}
          </p>
        </div>

        {loading ? (
          <div className="orders-loading">Loading your orders...</div>
        ) : orders.length === 0 ? (
          <div className="orders-empty page-enter">
            <h3>No orders yet</h3>
            <p>Place an order from your cart to see delivery tracking here.</p>
          </div>
        ) : (
          <div className="orders-grid">
            {orders.map((order, index) => {
              const status = getOrderStatus(order.deliveryDate);

              return (
                <article className="order-card page-enter" key={order._id || order.id || index}>
                  <div className="order-card-top">
                    <h3>Order #{orders.length - index}</h3>
                    <span className={`order-status ${status === 'Delivered' ? 'delivered' : 'in-transit'}`}>
                      {status}
                    </span>
                  </div>

                  <div className="order-dates">
                    <p>
                      <strong>Order Date:</strong> {formatDateTime(order.orderDate)}
                    </p>
                    <p>
                      <strong>Delivery Date:</strong> {formatDateTime(order.deliveryDate)}
                    </p>
                  </div>

                  <ul className="order-items">
                    {(order.items || []).map((item, itemIndex) => (
                      <li key={`${item.id || item.name}-${itemIndex}`} className="order-item">
                        <span className="item-name">{item.name}</span>
                        <span className="item-meta">
                          {item.quantity} x ${Number(item.price).toFixed(2)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="order-total">
                    <span>Total Amount</span>
                    <strong>${Number(order.totalAmount || 0).toFixed(2)}</strong>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersPage;
