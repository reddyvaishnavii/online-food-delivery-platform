import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './RestaurantDetail.css';

const RestaurantDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRestaurantDetail();
  }, [id]);

  const fetchRestaurantDetail = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/restaurants/${id}`);
      const data = await response.json();
      setRestaurant(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching restaurant:', error);
      setLoading(false);
    }
  };

  const handleAddToCart = (item) => {
    const cartItem = {
      id: item._id || item.id,
      name: item.name,
      price: item.price,
      description: item.description
    };

    const restaurantInfo = {
      id: restaurant._id,
      name: restaurant.name,
      cuisine: restaurant.cuisine
    };

    addToCart(cartItem, restaurantInfo);
    alert(`${item.name} added to cart!`);
  };

  if (loading) {
    return <div className="loading">Loading restaurant...</div>;
  }

  if (!restaurant) {
    return <div className="error">Restaurant not found</div>;
  }

  // Use menu from restaurant or sample menu items
  const menuItems = restaurant.menu && restaurant.menu.length > 0 ? restaurant.menu : [
    { id: 1, name: 'Margherita Pizza', price: 12.99, description: 'Classic pizza with tomato and mozzarella', image: 'https://via.placeholder.com/200' },
    { id: 2, name: 'Pepperoni Pizza', price: 14.99, description: 'Pizza with pepperoni and cheese', image: 'https://via.placeholder.com/200' },
    { id: 3, name: 'Veggie Pizza', price: 13.99, description: 'Pizza loaded with vegetables', image: 'https://via.placeholder.com/200' },
    { id: 4, name: 'BBQ Chicken Pizza', price: 15.99, description: 'Pizza with BBQ sauce and chicken', image: 'https://via.placeholder.com/200' },
  ];

  return (
    <div className="restaurant-detail">
      <div className="restaurant-header">
        <img 
          src={restaurant.image || 'https://via.placeholder.com/1200x400'} 
          alt={restaurant.name}
          className="restaurant-banner"
        />
        <div className="restaurant-info-overlay">
          <h1>{restaurant.name}</h1>
          <p className="cuisine">{restaurant.cuisine}</p>
          <div className="restaurant-meta">
            <span>⭐ {restaurant.rating || '4.5'}</span>
            <span>🚚 {restaurant.deliveryTime || '30'} min</span>
            <span>💰 ${restaurant.minOrder || '10'} minimum</span>
          </div>
        </div>
      </div>

      <div className="menu-section">
        <h2>Menu</h2>
        <div className="menu-grid">
          {menuItems.map(item => (
            <div key={item._id || item.id} className="menu-item">
              <img src={item.image || 'https://via.placeholder.com/200'} alt={item.name} />
              <div className="menu-item-info">
                <h3>{item.name}</h3>
                <p className="menu-item-description">{item.description}</p>
                <div className="menu-item-footer">
                  <span className="price">${item.price.toFixed(2)}</span>
                  <button 
                    className="add-to-cart-btn"
                    onClick={() => handleAddToCart(item)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RestaurantDetail;