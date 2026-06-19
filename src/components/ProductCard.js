import React from 'react';
import './ProductCard.css';

function ProductCard({ product }) {
  const { brand, name, price, emoji, bg, rating, badge, discount } = product;
  const stars = '★'.repeat(rating) + '☆'.repeat(5 - rating);

  return (
    <div className="card">
      <div className="card-img" style={{ background: bg }}>
        <span>{emoji}</span>
        {badge && (
          <span className={`badge badge-${badge}`}>
            {badge === 'sale' ? `-${discount}%` : 'New'}
          </span>
        )}
      </div>
      <div className="card-body">
        <div className="card-brand">{brand}</div>
        <div className="card-stars">{stars}</div>
        <div className="card-name">{name}</div>
        <div className="card-footer">
          <span className="card-price">₹{price.toLocaleString('en-IN')}</span>
          <button className="card-add">+ Add</button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
