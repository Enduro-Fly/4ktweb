// components/NotFoundPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './NotFoundPage.css';

const NotFoundPage = () => {
  return (
    <div className="not-found-container">
      <div className="not-found-content">
        <h1>404</h1>
        <h2>Страница не найдена</h2>
        <p>Страница, которую вы ищете, не существует.</p>
        <Link to="/products" className="back-to-products">
          вернуться к товарам
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;