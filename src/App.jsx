import React, { useState } from "react";
import Movie from "./movie";
import App1 from "./withourenv";


const WEATHER_API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const WEATHER_BASE_URL = "https://api.openweathermap.org/data/2.5";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Function to get weather icon based on condition
  const getWeatherIcon = (condition) => {
    const mainCondition = condition.toLowerCase();
    
    if (mainCondition.includes('clear') || mainCondition.includes('sun')) {
      return '☀️';
    } else if (mainCondition.includes('cloud')) {
      return '☁️';
    } else if (mainCondition.includes('rain')) {
      return '🌧️';
    } else if (mainCondition.includes('thunder') || mainCondition.includes('storm')) {
      return '⛈️';
    } else if (mainCondition.includes('snow')) {
      return '❄️';
    } else if (mainCondition.includes('mist') || mainCondition.includes('fog')) {
      return '🌫️';
    } else if (mainCondition.includes('drizzle')) {
      return '🌦️';
    } else {
      return '🌡️';
    }
  };

  const getWeather = async () => {
    if (!city) {
      setError("Please enter a city");
      return;
    }

    setLoading(true);
    setError("");
    
    try {
      const url = `${WEATHER_BASE_URL}/weather?q=${city}&appid=${WEATHER_API_KEY}&units=metric`;
      
      const res = await fetch(url);
      const data = await res.json();
      
      if (res.ok) {
        setWeather(data);
      } else {
        setError(data.message || "City not found");
        setWeather(null);
      }
    } catch (err) {
      setError("Failed to fetch weather");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      getWeather();
    }
  };

  return (
   <>
    <div style={{ 
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#fafafa",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      margin: 0,
      padding: "20px"
    }}>
      <div style={{ maxWidth: "400px", width: "100%" }}>
        <h1 style={{ 
          fontSize: "24px", 
          fontWeight: "400",
          color: "#333",
          marginBottom: "30px",
          textAlign: "center",
          letterSpacing: "-0.5px"
        }}>
          Weather
        </h1>
        
        <div style={{ 
          display: "flex", 
          gap: "8px",
          marginBottom: "30px"
        }}>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter city name"
            style={{ 
              flex: 1,
              padding: "12px 16px",
              fontSize: "15px",
              border: "1px solid #e0e0e0",
              borderRadius: "12px",
              outline: "none",
              backgroundColor: "white",
              transition: "border-color 0.2s",
              fontFamily: "inherit"
            }}
            onFocus={(e) => e.target.style.borderColor = "#999"}
            onBlur={(e) => e.target.style.borderColor = "#e0e0e0"}
          />
          <button 
            onClick={getWeather} 
            style={{ 
              padding: "12px 24px",
              fontSize: "15px",
              border: "none",
              borderRadius: "12px",
              backgroundColor: "#333",
              color: "white",
              cursor: "pointer",
              transition: "background-color 0.2s",
              fontFamily: "inherit",
              fontWeight: "500"
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = "#444"}
            onMouseLeave={(e) => e.target.style.backgroundColor = "#333"}
          >
            Search
          </button>
        </div>

        {loading && (
          <p style={{ textAlign: "center", color: "#999", fontSize: "14px" }}>Loading...</p>
        )}
        
        {error && (
          <p style={{ textAlign: "center", color: "#e74c3c", fontSize: "14px" }}>{error}</p>
        )}

        {weather && (
          <div style={{ 
            backgroundColor: "white",
            borderRadius: "20px",
            padding: "30px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.02)"
          }}>
            <div style={{ textAlign: "center", marginBottom: "30px" }}>
              <span style={{ fontSize: "64px", display: "block", marginBottom: "10px" }}>
                {getWeatherIcon(weather.weather[0].description)}
              </span>
              <h2 style={{ 
                fontSize: "18px", 
                fontWeight: "500",
                color: "#666",
                margin: "0 0 4px 0"
              }}>
                {weather.name}
              </h2>
              <p style={{ 
                fontSize: "14px", 
                color: "#999",
                margin: "0",
                textTransform: "uppercase",
                letterSpacing: "0.5px"
              }}>
                {weather.sys.country}
              </p>
            </div>

            <div style={{ textAlign: "center", marginBottom: "30px" }}>
              <p style={{ 
                fontSize: "56px", 
                fontWeight: "300",
                color: "#333",
                margin: "0",
                lineHeight: 1
              }}>
                {Math.round(weather.main.temp)}°
              </p>
              <p style={{ 
                fontSize: "14px", 
                color: "#999",
                margin: "8px 0 0 0",
                textTransform: "capitalize"
              }}>
                {weather.weather[0].description}
              </p>
            </div>

            <div style={{ 
              display: "grid", 
              gridTemplateColumns: "1fr 1fr", 
              gap: "16px",
              borderTop: "1px solid #f0f0f0",
              paddingTop: "24px"
            }}>
              <div style={{ textAlign: "center" }}>
                <p style={{ fontSize: "12px", color: "#999", margin: "0 0 4px 0" }}>FEELS LIKE</p>
                <p style={{ fontSize: "16px", color: "#333", margin: "0", fontWeight: "500" }}>
                  {Math.round(weather.main.feels_like)}°
                </p>
              </div>
              <div style={{ textAlign: "center" }}>
                <p style={{ fontSize: "12px", color: "#999", margin: "0 0 4px 0" }}>HUMIDITY</p>
                <p style={{ fontSize: "16px", color: "#333", margin: "0", fontWeight: "500" }}>
                  {weather.main.humidity}%
                </p>
              </div>
              <div style={{ textAlign: "center" }}>
                <p style={{ fontSize: "12px", color: "#999", margin: "0 0 4px 0" }}>WIND</p>
                <p style={{ fontSize: "16px", color: "#333", margin: "0", fontWeight: "500" }}>
                  {weather.wind.speed} m/s
                </p>
              </div>
              <div style={{ textAlign: "center" }}>
                <p style={{ fontSize: "12px", color: "#999", margin: "0 0 4px 0" }}>PRESSURE</p>
                <p style={{ fontSize: "16px", color: "#333", margin: "0", fontWeight: "500" }}>
                  {weather.main.pressure} hPa
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

    </div>

  {/* <App1/> */}
   </>
  );
}

export default App;