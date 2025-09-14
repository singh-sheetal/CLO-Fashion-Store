// src/App.js
import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setItems, setLoading } from './store/store';
import SearchBar from './components/SearchBar/SearchBar';
import FilterSection from './components/FilterSection/FilterSection';
import ContentGrid from './components/ContentGrid/ContentGrid';
import './App.css';

function App() {
  const dispatch = useDispatch();

  // Fetch data when app loads
  useEffect(() => {
    const fetchData = async () => {
      dispatch(setLoading(true));
      try {
        const response = await fetch('https://closet-recruiting-api.azurewebsites.net/api/data');
        const data = await response.json();
        dispatch(setItems(data));
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        dispatch(setLoading(false));
      }
    };

    fetchData();
  }, [dispatch]);

  return (
    <div className="app-container">
      <div className="header">
        <div className="logo">CONNECT</div>
        <div className="badge">REQUIRED FEATURE</div>
      </div>
      
      <div className="main-content">
        <div className="section">
          <h2 className="section-title">Keyword search</h2>
          <SearchBar />
        </div>
        
        <div className="section">
          <h2 className="section-title">Contents Filter</h2>
          <FilterSection />
        </div>
        
        <div className="section">
          <h2 className="section-title">Contents List</h2>
          <ContentGrid />
        </div>
      </div>
    </div>
  );
}

export default App;