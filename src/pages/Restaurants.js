import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Restaurants.css';

const Restaurants = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/restaurants');
      const data = await response.json();
      setRestaurants(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching restaurants:', error);
      setLoading(false);
    }
  };

  const filteredRestaurants = restaurants.filter(restaurant =>
    restaurant.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <div className="loading">Loading restaurants...</div>;
  }

  return (
    <div className="restaurants-page">
      <div className="restaurants-header">
        <h1>All Restaurants</h1>
        <input
          type="text"
          placeholder="Search restaurants..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-bar"
        />
      </div>

      <div className="restaurants-grid">
        {filteredRestaurants.map(restaurant => (
          <Link 
            to={`/restaurant/${restaurant._id}`} 
            key={restaurant._id}
            className="restaurant-card"
          >
            <img 
              src={restaurant.image || 'https://via.placeholder.com/300x200'} 
              alt={restaurant.name}
              className="restaurant-image"
            />
            <div className="restaurant-info">
              <h3>{restaurant.name}</h3>
              <p className="restaurant-cuisine">{restaurant.cuisine}</p>
              <div className="restaurant-details">
                <span className="rating">⭐ {restaurant.rating || '4.5'}</span>
                <span className="delivery-time">🚚 {restaurant.deliveryTime || '30'} min</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filteredRestaurants.length === 0 && (
        <div className="no-results">
          <p>No restaurants found</p>
        </div>
      )}
    </div>
  );
};

export default Restaurants;