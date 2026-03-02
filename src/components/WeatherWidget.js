import React, { useState, useEffect } from 'react';

const WeatherWidget = () => {
  const [weather, setWeather] = useState({
    temp: 22,
    condition: 'Sunny',
    location: 'New York',
    icon: '☀️'
  });

  // Simulated weather update
  useEffect(() => {
    const weatherConditions = [
      { temp: 22, condition: 'Sunny', icon: '☀️' },
      { temp: 18, condition: 'Cloudy', icon: '☁️' },
      { temp: 15, condition: 'Rainy', icon: '🌧️' },
      { temp: 25, condition: 'Clear', icon: '✨' },
    ];
    
    const interval = setInterval(() => {
      const random = weatherConditions[Math.floor(Math.random() * weatherConditions.length)];
      setWeather(random);
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="weather-widget glass-mini">
      <div className="weather-icon">{weather.icon}</div>
      <div className="weather-info">
        <span className="weather-temp">{weather.temp}°C</span>
        <span className="weather-condition">{weather.condition}</span>
      </div>
    </div>
  );
};

export default WeatherWidget;