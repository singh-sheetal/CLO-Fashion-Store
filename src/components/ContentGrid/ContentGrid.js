// src/components/ContentGrid.js
import React, { useState, useEffect, useCallback } from 'react';
import { useSelector } from 'react-redux';
import ContentItem from '../ContentItem/ContentItem';
import './ContentGrid.css';

function ContentGrid() {
  const { filteredItems, loading } = useSelector(state => state.store);
  const [displayedItems, setDisplayedItems] = useState([]);
  const [itemsToShow, setItemsToShow] = useState(12);

  // Update displayed items when filtered items change or itemsToShow changes
  useEffect(() => {
    setDisplayedItems(filteredItems.slice(0, itemsToShow));
  }, [filteredItems, itemsToShow]);

  // Reset itemsToShow when filters change
  useEffect(() => {
    setItemsToShow(12);
  }, [filteredItems]);

  // Infinite scroll functionality
  const handleScroll = useCallback(() => {
    if (window.innerHeight + document.documentElement.scrollTop 
        >= document.documentElement.offsetHeight - 1000) {
      // Load more items when user is near bottom
      if (displayedItems.length < filteredItems.length) {
        setItemsToShow(prev => prev + 12);
      }
    }
  }, [displayedItems.length, filteredItems.length]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // Manual load more button (alternative to infinite scroll)
  const loadMore = () => {
    setItemsToShow(prev => prev + 12);
  };

  if (loading) {
    return <div className="loading-message">Loading items...</div>;
  }

  if (filteredItems.length === 0) {
    return (
      <div className="no-results-message">
        No items found. Try adjusting your filters or search terms.
      </div>
    );
  }

  const hasMoreItems = displayedItems.length < filteredItems.length;

  return (
    <>
      <div className="grid-container">
        {displayedItems.map(item => (
          <ContentItem key={item.id} item={item} />
        ))}
      </div>
      
      {hasMoreItems && (
        <button className="load-more-button" onClick={loadMore}>
          Load More Items ({filteredItems.length - displayedItems.length} remaining)
        </button>
      )}
    </>
  );
}

export default ContentGrid;