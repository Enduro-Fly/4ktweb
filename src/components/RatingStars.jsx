// components/RatingStars.jsx
import React from 'react';
import './RatingStars.css';

const RatingStars = ({ rating }) => {
  const fullStars = Math.round(rating);
  
  return (
    <div className="rating-stars">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`star ${star <= fullStars ? 'filled' : ''}`}
        >
          ★
        </span>
      ))}
      <span className="rating-value">({rating})</span>
    </div>
  );
};

export default RatingStars;