// src/components/SearchBar.js
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateKeywordFilter, applyFilters } from '../../store/store';
import './SearchBar.css';

function SearchBar() {
  const dispatch = useDispatch();
  const keyword = useSelector(state => state.store.filters.keyword);

  // Handle search input change
  const handleSearchChange = (e) => {
    const value = e.target.value;
    dispatch(updateKeywordFilter(value));
    dispatch(applyFilters()); // Apply filters immediately as user types
  };

  return (
    <div className="search-container">
      <input
        type="text"
        className="search-input"
        placeholder="Find the items you're looking for"
        value={keyword}
        onChange={handleSearchChange}
      />
      <button className="search-icon">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
        </svg>
      </button>
    </div>
  );
}

export default SearchBar;