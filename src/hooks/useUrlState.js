// src/hooks/useUrlState.js
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updatePricingFilter, updateKeywordFilter, applyFilters } from '../store/store';

/**
 * Custom hook to persist filter state in URL parameters
 * This ensures filters persist across page reloads without using browser storage
 */
function useUrlState() {
  const dispatch = useDispatch();
  const { pricing, keyword } = useSelector(state => state.store.filters);

  // Load state from URL on component mount
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    
    // Get pricing filters from URL
    const pricingParam = urlParams.get('pricing');
    if (pricingParam) {
      const pricingArray = pricingParam.split(',').filter(p => p);
      dispatch(updatePricingFilter(pricingArray));
    }
    
    // Get keyword from URL
    const keywordParam = urlParams.get('search');
    if (keywordParam) {
      dispatch(updateKeywordFilter(decodeURIComponent(keywordParam)));
    }
    
    // Apply filters after loading from URL
    if (pricingParam || keywordParam) {
      dispatch(applyFilters());
    }
  }, [dispatch]);

  // Update URL when filters change
  useEffect(() => {
    const urlParams = new URLSearchParams();
    
    // Add pricing filters to URL
    if (pricing.length > 0) {
      urlParams.set('pricing', pricing.join(','));
    }
    
    // Add keyword to URL
    if (keyword.trim()) {
      urlParams.set('search', encodeURIComponent(keyword));
    }
    
    // Update URL without page reload
    const newUrl = urlParams.toString() 
      ? `${window.location.pathname}?${urlParams.toString()}`
      : window.location.pathname;
      
    window.history.replaceState(null, '', newUrl);
  }, [pricing, keyword]);
}

export default useUrlState;