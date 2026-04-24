import { useState, useEffect } from 'react';
import './DynamicYield.css';

const DynamicYield = () => {
  const [condition, setCondition] = useState({ weather: 'Loading...', time: 'Loading...' });
  const [recommendation, setRecommendation] = useState(null);
  const [isUpdating, setIsUpdating] = useState(true);

  const getRecommendation = (tempC, hour) => {
    let item = 'Classic Big Mac Meal (Fastest to prepare)';
    let img = '🍔';

    if (hour < 10) {
      item = 'Premium Roast Coffee & Hash Browns';
      img = '☕';
    } else if (hour > 22 || hour < 4) {
      item = '20-piece Chicken McNuggets Sharebox';
      img = '🍗';
    } else if (tempC > 25) { 
      item = 'Oreo McFlurry & Iced Caramel Macchiato';
      img = '🍦';
    } else if (tempC < 15) { 
      item = 'Hot Chocolate & a Warm Apple Pie';
      img = '🥧';
    }
    return { item, img };
  };

  const parseWeatherCode = (code) => {
    // Open-Meteo WMO weather codes
    if (code <= 3) return 'Clear/Cloudy 🌤️';
    if (code >= 51 && code <= 67) return 'Rainy 🌧️';
    if (code >= 71 && code <= 82) return 'Snowy ❄️';
    if (code >= 95) return 'Thunderstorm ⛈️';
    return 'Mild ⛅';
  };

  useEffect(() => {
    const fetchRealData = async () => {
      setIsUpdating(true);
      
      try {
        // 1. Get real time
        const now = new Date();
        const hour = now.getHours();
        const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        const fetchWeatherByCoords = async (lat, lon) => {
          const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
          const data = await res.json();
          
          const tempC = data.current_weather.temperature;
          const weatherDesc = parseWeatherCode(data.current_weather.weathercode);
          
          setCondition({ 
            weather: `${weatherDesc} (${tempC}°C)`, 
            time: timeString 
          });

          setRecommendation(getRecommendation(tempC, hour));
          setIsUpdating(false);
        };

        const fallbackToIP = async () => {
          try {
            const ipRes = await fetch('https://get.geojs.io/v1/ip/geo.json');
            const ipData = await ipRes.json();
            await fetchWeatherByCoords(ipData.latitude, ipData.longitude);
          } catch (e) {
            console.error("IP Fallback failed:", e);
            setCondition({ weather: 'Offline (Est: 20°C)', time: timeString });
            setRecommendation(getRecommendation(20, hour));
            setIsUpdating(false);
          }
        };

        // 2. Get real location & weather
        if (!navigator.geolocation) {
          await fallbackToIP();
          return;
        }

        navigator.geolocation.getCurrentPosition(async (position) => {
          await fetchWeatherByCoords(position.coords.latitude, position.coords.longitude);
        }, (error) => {
          console.warn("Browser location denied/failed. Falling back to IP geolocation...");
          fallbackToIP();
        });

      } catch (err) {
        console.error("Failed to fetch weather:", err);
      }
    };

    fetchRealData();
    // Update every 60 seconds
    const interval = setInterval(fetchRealData, 60000); 
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-panel dy-container">
      <div className="panel-header">
        <div className="panel-icon">📊</div>
        <div className="panel-title">
          <h2>Dynamic Yield AI</h2>
          <p>Personalized Digital Menu Board</p>
        </div>
      </div>

      <div className="sensor-data">
        <div className="sensor-badge">
          <span className="label">Weather Sensor</span>
          <span className="value">{condition.weather}</span>
        </div>
        <div className="sensor-badge">
          <span className="label">Time Context</span>
          <span className="value">{condition.time}</span>
        </div>
      </div>

      <div className={`recommendation-display ${isUpdating ? 'updating' : ''}`}>
        {isUpdating ? (
          <div className="loader">AI Processing Context...</div>
        ) : (
          <>
            <div className="rec-image">{recommendation?.img}</div>
            <div className="rec-text">
              <h3>Recommended for you right now</h3>
              <p className="gradient-text">{recommendation?.item}</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default DynamicYield;
