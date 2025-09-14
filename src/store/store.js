// src/store/store.js
import { configureStore, createSlice } from '@reduxjs/toolkit';

// Initial state
const initialState = {
  items: [], // All items from API
  filteredItems: [], // Items after filtering
  filters: {
    pricing: [], // Selected pricing options: 'paid', 'free', 'view-only'
    keyword: '' // Search keyword
  },
  loading: false,
  currentPage: 1,
  itemsPerPage: 12
};

// Simple slice to manage all our state
const storeSlice = createSlice({
  name: 'store',
  initialState,
  reducers: {
    // Set all items from API
    setItems: (state, action) => {
      state.items = action.payload;
      state.filteredItems = action.payload; // Initially show all items
    },
    
    // Set loading state
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    
    // Update pricing filter
    updatePricingFilter: (state, action) => {
      state.filters.pricing = action.payload;
    },
    
    // Update keyword search
    updateKeywordFilter: (state, action) => {
      state.filters.keyword = action.payload;
    },
    
    // Apply all filters to items
    applyFilters: (state) => {
      let filtered = [...state.items];
      
      // Apply pricing filter
      if (state.filters.pricing.length > 0) {
        filtered = filtered.filter(item => {
          if (state.filters.pricing.includes('paid') && item.pricingOption === 0) return true;
          if (state.filters.pricing.includes('free') && item.pricingOption === 1) return true;
          if (state.filters.pricing.includes('view-only') && item.pricingOption === 2) return true;
          return false;
        });
      }
      
      // Apply keyword filter
      if (state.filters.keyword.trim()) {
        const keyword = state.filters.keyword.toLowerCase();
        filtered = filtered.filter(item => 
          item.creator.toLowerCase().includes(keyword) ||
          item.title.toLowerCase().includes(keyword)
        );
      }
      
      state.filteredItems = filtered;
      state.currentPage = 1; // Reset to first page when filtering
    },
    
    // Reset all filters
    resetFilters: (state) => {
      state.filters.pricing = [];
      state.filters.keyword = '';
      state.filteredItems = [...state.items];
      state.currentPage = 1;
    },
    
    // Load more items (for infinite scroll)
    loadMoreItems: (state) => {
      state.currentPage += 1;
    }
  }
});

// Export actions
export const { 
  setItems, 
  setLoading, 
  updatePricingFilter, 
  updateKeywordFilter, 
  applyFilters, 
  resetFilters,
  loadMoreItems 
} = storeSlice.actions;

// Create store
const store = configureStore({
  reducer: {
    store: storeSlice.reducer
  }
});

export default store;