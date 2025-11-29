// components/WeatherForecast.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_KEY = "883c528ea9f4d500eb73c410df9caffc";

function WeatherForecast() {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState('Delhi');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchWeather = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      setWeather(response.data);
      setError(null);
    } catch (err) {
      setError('Unable to fetch weather data');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  const handleCityChange = (e) => {
    setCity(e.target.value);
  };

  const handleFetchClick = () => {
    fetchWeather();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-blue-800 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8 text-gray-800">
        <h2 className="text-4xl font-bold text-center text-blue-700 mb-8">🌦️ Weather Forecast</h2>

        <div className="search flex items-center space-x-4 mb-6">
          <input
            type="text"
            value={city}
            onChange={handleCityChange}
            className="flex-1 p-3 rounded-full border border-gray-300 focus:outline-none text-gray-800"
            placeholder="Enter city name"
          />
          <button
            onClick={handleFetchClick}
            className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition"
          >
            🔍
          </button>
        </div>

        {loading && <p className="text-center text-blue-500">Loading...</p>}
        {error && <p className="text-center text-red-500">{error}</p>}

        {weather && (
          <div className="text-center space-y-8">
            <div className="temp text-6xl font-extralight text-blue-700">
              {Math.round(weather.main.temp)}°C
            </div>
            <div className="city text-2xl font-semibold">{weather.name}, {weather.sys.country}</div>

            <div className="bottom grid grid-cols-2 gap-6 mt-6">
              <div className="info-card bg-blue-100 rounded-xl p-4 shadow-md flex items-center space-x-4">
                <img
                  src="https://img.icons8.com/ios-filled/50/000000/thermometer.png"
                  alt="Feels Like"
                  className="h-10"
                />
                <div>
                  <p className="font-semibold text-gray-700">Feels Like</p>
                  <p>{Math.round(weather.main.feels_like)}°C</p>
                </div>
              </div>

              <div className="info-card bg-blue-100 rounded-xl p-4 shadow-md flex items-center space-x-4">
                <img
                  src="https://img.icons8.com/ios-filled/50/000000/humidity.png"
                  alt="Humidity"
                  className="h-10"
                />
                <div>
                  <p className="font-semibold text-gray-700">Humidity</p>
                  <p>{weather.main.humidity}%</p>
                </div>
              </div>

              <div className="info-card bg-blue-100 rounded-xl p-4 shadow-md flex items-center space-x-4">
                <img
                  src="https://img.icons8.com/ios-filled/50/000000/wind.png"
                  alt="Wind"
                  className="h-10"
                />
                <div>
                  <p className="font-semibold text-gray-700">Wind Speed</p>
                  <p>{weather.wind.speed} m/s</p>
                </div>
              </div>

              <div className="info-card bg-blue-100 rounded-xl p-4 shadow-md flex items-center space-x-4">
                <img
                  src="https://img.icons8.com/ios-filled/50/000000/cloud.png"
                  alt="Conditions"
                  className="h-10"
                />
                <div>
                  <p className="font-semibold text-gray-700">Conditions</p>
                  <p>{weather.weather[0].description}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default WeatherForecast;
