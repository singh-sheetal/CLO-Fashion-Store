// src/components/ContentItem.js
import React from 'react';
import './ContentItem.css';

function ContentItem({ item }) {
  // Helper function to get price display based on pricing option
  const getPriceDisplay = () => {
    switch(item.pricingOption) {
      case 0: // Paid
        return {
          type: 'paid',
          display: `${item.price.toFixed(2)}`
        };
      case 1: // Free
        return {
          type: 'free',
          display: 'FREE'
        };
      case 2: // View Only
        return {
          type: 'view-only',
          display: 'View Only'
        };
      default:
        return {
          type: 'paid',
          display: `${item.price.toFixed(2)}`
        };
    }
  };

  const priceInfo = getPriceDisplay();

  return (
    <div className="item-container">
      <img 
        className="item-image"
        src={item.imagePath} 
        alt={item.title}
        onError={(e) => {
          // Fallback for broken images
          e.target.style.backgroundColor = '#404040';
          e.target.alt = 'Image not available';
        }}
      />
      <div className="item-content">
        <div className="item-info">
          <div className="item-details">
            <h3 className="item-title">{item.title}</h3>
            <p className="item-creator">{item.creator}</p>
          </div>
          <div className="item-price">
            <span className={`price-tag ${priceInfo.type}`}>
              {priceInfo.display}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContentItem;