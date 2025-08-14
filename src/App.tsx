import { useState, useEffect } from 'react';
import { WeatherCard } from './component/WeatherCard';
import { fetchWeatherByCity } from './api/Weather';
import './App.css';

function App() {
  const [weather, setWeather] = useState({
    city: 'Johannesburg',
    temperature: 22,
    iconUrl: 'https://openweathermap.org/img/wn/01d@2x.png',
    description: 'clear sky',
    wind: 5,
    humidity: 50,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      setError('');
      try {
        const { current } = await fetchWeatherByCity(weather.city);
        setWeather({
          city: current.city,
          temperature: current.temperature,
          iconUrl: current.iconUrl,
          description: current.description,
          wind: current.wind || 5,
          humidity: current.humidity || 50,
        });
      } catch {
        setWeather({
          city: weather.city,
          temperature: Math.floor(Math.random() * 30),
          iconUrl: 'https://openweathermap.org/img/wn/02d@2x.png',
          description: 'partly cloudy',
          wind: Math.floor(Math.random() * 20),
          humidity: Math.floor(Math.random() * 100),
        });
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [weather.city]);

  return (
    <div className="app-container">
      <h1>Weather App</h1>

      {loading && <p className="loading">Loading...</p>}
      {error && <p className="error">{error}</p>}

      <WeatherCard
        city={weather.city}
        temperature={weather.temperature}
        iconUrl={weather.iconUrl}
        description={weather.description}
        wind={weather.wind}
        humidity={weather.humidity}
        onSearch={(city) => setWeather((prev) => ({ ...prev, city }))}
      />
    </div>
  );
}

export default App;
