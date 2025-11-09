import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Cart.css';

const Cart = () => {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const {
    cartItems,
    restaurant,
    updateQuantity,
    removeFromCart,
    calculateSubtotal,
    calculateTax,
    calculateDeliveryFee,
    calculateTotal,
    clearCart
  } = useCart();

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    if (!isLoggedIn) {
      alert('Please login to place an order');
      navigate('/login');
      return;
    }

    // For now, just show success and clear cart
    alert('Order placed successfully! (This will be connected to backend)');
    clearCart();
    navigate('/orders');
  };

  return (
    <div className="cart-page">
      <div className="cart-container">
        <h1>Your Cart</h1>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <h2>🛒 Your cart is empty</h2>
            <p>Add some delicious items to get started!</p>
            <button onClick={() => navigate('/restaurants')} className="browse-btn">
              Browse Restaurants
            </button>
          </div>
        ) : (
          <>
            {restaurant && (
              <div className="cart-restaurant-info">
                <h3>Ordering from: {restaurant.name}</h3>
              </div>
            )}

            <div className="cart-items">
              {cartItems.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="item-info">
                    <h3>{item.name}</h3>
                    {restaurant && <p className="restaurant-name">{restaurant.name}</p>}
                    <p className="item-price">${item.price.toFixed(2)}</p>
                  </div>
                  <div className="item-actions">
                    <div className="quantity-controls">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                    </div>
                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                      🗑️ Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h2>Order Summary</h2>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${calculateSubtotal().toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Delivery Fee</span>
                <span>${calculateDeliveryFee().toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Tax</span>
                <span>${calculateTax().toFixed(2)}</span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <span>${calculateTotal().toFixed(2)}</span>
              </div>
              <button className="checkout-btn" onClick={handleCheckout}>
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;