import React, { useState } from 'react';
import './App.css';

const apiKey = {
  key: 'bb8304ed7175e3910448f07ea5192b5b',
  base: 'https://api.openweathermap.org/data/2.5/',
};

const App = () => {
  const [search, setSearch] = useState('');
  const [weather, setWeather] = useState({});

  const searchPressed = () => {
    fetch(`${apiKey.base}weather?q=${search}&units=metric&APPID=${apiKey.key}`)
      .then(res => res.json())
      .then(result => {
        setWeather(result);
        setSearch('');
        console.log(result);
      });
  };

  return (
    <div className="app">
      <h1>Weather App</h1>
      <div>
        <input
          type="text"
          placeholder="Enter City"
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={searchPressed}>Search</button>
      </div>

      {(typeof weather.main !== "undefined") ? (
        <div>
          <p>{weather.name}</p>
          <p>Temp: {weather.main.temp}°C</p>
          <p>Weather: {weather.weather[0].description}</p>
          <p>Wind Speed: {weather.wind.speed} m/s</p>
        </div>
      ) : (
        <h1>Error</h1>
      )}
    </div>
  );
};

export default App;
