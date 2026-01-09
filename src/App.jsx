import React, { useState } from 'react';
import './index.css';

function App() {
  const [city, setCity] = useState('');
  const [geoData, setGeoData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCityData = async () => {
    if (!city.trim()) return;
    setLoading(true);
    setError(null);
    setGeoData(null);
    
    try {
      const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);
      
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      
      const data = await response.json();
      
      if (!data.results || data.results.length === 0) {
        throw new Error('City not found. Please try another name.');
      }

      setGeoData(data.results[0]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') fetchCityData();
  };

  return (
    <div className="app-container">
      <div className="glass-card">
        <header className="header">
          <h1 className="title">City Explorer</h1>
          <p className="subtitle">Discover population & coordinates globally</p>
        </header>
        
        <div className="search-container">
          <div className="input-wrapper">
            <input 
              type="text" 
              placeholder="Enter city name (e.g., Tokyo)" 
              value={city}
              onChange={(e) => setCity(e.target.value)}
              onKeyDown={handleKeyPress}
              className="search-input"
            />
          </div>
          <button 
            onClick={fetchCityData} 
            className="search-button"
            disabled={loading || !city.trim()}
          >
            {loading ? <span className="loader"></span> : 'Search'}
          </button>
        </div>

        <div className="content-area">
          {error && (
            <div className="error-card">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
              <span>{error}</span>
            </div>
          )}

          {geoData && (
            <div className="result-card fade-in">
              <div className="result-header">
                <h2 className="city-name">{geoData.name}</h2>
                <span className="country-badge">{geoData.country}</span>
              </div>
              
              <div className="stats-grid">
                <div className="stat-item">
                  <span className="stat-label">Population</span>
                  <span className="stat-value">
                    {geoData.population ? geoData.population.toLocaleString() : 'N/A'}
                  </span>
                </div>
                
                <div className="stat-item">
                  <span className="stat-label">Latitude</span>
                  <span className="stat-value">{geoData.latitude.toFixed(4)}°</span>
                </div>
                
                <div className="stat-item">
                  <span className="stat-label">Longitude</span>
                  <span className="stat-value">{geoData.longitude.toFixed(4)}°</span>
                </div>
              </div>
              
              {geoData.country_code && (
                 <div className="flag-container">
                   <img 
                     src={`https://flagcdn.com/w160/${geoData.country_code.toLowerCase()}.png`}
                     alt={`${geoData.country} flag`}
                     className="country-flag"
                   />
                 </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
