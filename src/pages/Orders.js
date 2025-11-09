import React, { useState, useEffect } from 'react';
import './Orders.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/orders', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      setOrders(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching orders:', error);
      // Sample data for demo
      setOrders([
        {
          _id: '1',
          restaurant: { name: 'Pizza Palace' },
          items: [
            { name: 'Margherita Pizza', quantity: 2, price: 12.99 },
            { name: 'Pepperoni Pizza', quantity: 1, price: 14.99 }
          ],
          total: 40.97,
          status: 'delivered',
          createdAt: '2024-01-15T10:30:00'
        },
        {
          _id: '2',
          restaurant: { name: 'Burger House' },
          items: [
            { name: 'Classic Burger', quantity: 3, price: 9.99 }
          ],
          total: 29.97,
          status: 'in-progress',
          createdAt: '2024-01-16T14:20:00'
        }
      ]);
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return '#ffc107';
      case 'preparing': return '#2196f3';
      case 'in-progress': return '#ff9800';
      case 'delivered': return '#4caf50';
      case 'cancelled': return '#f44336';
      default: return '#9e9e9e';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  };

  if (loading) {
    return <div className="loading">Loading orders...</div>;
  }

  return (
    <div className="orders-page">
      <div className="orders-container">
        <h1>Your Orders</h1>

        {orders.length === 0 ? (
          <div className="no-orders">
            <h2>📦 No orders yet</h2>
            <p>Start ordering delicious food!</p>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map(order => (
              <div key={order._id} className="order-card">
                <div className="order-header">
                  <div>
                    <h3>{order.restaurant.name}</h3>
                    <p className="order-date">{formatDate(order.createdAt)}</p>
                  </div>
                  <span 
                    className="order-status"
                    style={{ backgroundColor: getStatusColor(order.status) }}
                  >
                    {order.status.toUpperCase()}
                  </span>
                </div>

                <div className="order-items">
                  {order.items.map((item, index) => (
                    <div key={index} className="order-item">
                      <span>{item.quantity}x {item.name}</span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="order-footer">
                  <span className="order-total">Total: ${order.total.toFixed(2)}</span>
                  <button className="reorder-btn">Reorder</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;