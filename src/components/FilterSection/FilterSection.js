// src/components/FilterSection.js
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updatePricingFilter, applyFilters, resetFilters } from '../../store/store';
import './FilterSection.css';

function FilterSection() {
  const dispatch = useDispatch();
  const pricingFilters = useSelector(state => state.store.filters.pricing);

  // Handle pricing filter change
  const handlePricingChange = (option, isChecked) => {
    let newFilters;
    
    if (isChecked) {
      // Add the option to filters
      newFilters = [...pricingFilters, option];
    } else {
      // Remove the option from filters
      newFilters = pricingFilters.filter(filter => filter !== option);
    }
    
    dispatch(updatePricingFilter(newFilters));
    dispatch(applyFilters());
  };

  // Handle reset button click
  const handleReset = () => {
    dispatch(resetFilters());
  };

  return (
    <div className="filter-container">
      <div className="filter-group">
        <span className="filter-label">Pricing Option</span>
        
        <div className="checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              className="checkbox"
              checked={pricingFilters.includes('paid')}
              onChange={(e) => handlePricingChange('paid', e.target.checked)}
            />
            Paid
          </label>
          
          <label className="checkbox-label">
            <input
              type="checkbox"
              className="checkbox"
              checked={pricingFilters.includes('free')}
              onChange={(e) => handlePricingChange('free', e.target.checked)}
            />
            Free
          </label>
          
          <label className="checkbox-label">
            <input
              type="checkbox"
              className="checkbox"
              checked={pricingFilters.includes('view-only')}
              onChange={(e) => handlePricingChange('view-only', e.target.checked)}
            />
            View Only
          </label>
        </div>
      </div>
      
      <button className="reset-button" onClick={handleReset}>
        RESET
      </button>
    </div>
  );
}

export default FilterSection;