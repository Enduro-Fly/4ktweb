// components/ProductDetail.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import RatingStars from './RatingStars';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!response.ok) {
          throw new Error('Product not found');
        }
        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleBack = () => {
    navigate(-1);
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (error || !product) {
    return <div className="error">Error: {error || 'Товар не найден'}</div>;
  }

  return (
    <div className="product-detail-container">
      <button className="back-button" onClick={handleBack}>
        ← Назад
      </button>
      
      <div className="product-detail">
        <div className="product-image-section">
          <img src={product.image} alt={product.title} />
        </div>
        
        <div className="product-info-section">
          <h1 className="product-title">{product.title}</h1>
          
          <div className="product-rating">
            <RatingStars rating={product.rating.rate} />
            <span className="rating-count">
              ({product.rating.count} reviews)
            </span>
          </div>
          
          <div className="product-price">${product.price}</div>
          
          <div className="product-category">
            <strong>Category:</strong> {product.category}
          </div>
          
          <div className="product-description">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;