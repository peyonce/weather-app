
import React, { useEffect, useState } from "react";
import styles from "./WeatherCard.module.css";

interface ForecastItem {
  date: string;
  temperature: number;
  iconUrl: string;
  description: string;
  wind: number;
  humidity: number;
}

interface WeatherCardProps {
  city: string;
  temperature: number;
  iconUrl: string;
  description: string;
  wind: number;
  humidity: number;
  forecast?: ForecastItem[];
  onSearch: (city: string) => void;
}

interface City {
  id: number;
  city: string;
}

const API_URL = "http://localhost:3000/savedCities";

export const WeatherCard: React.FC<WeatherCardProps> = ({
  city,
  temperature,
  iconUrl,
  description,
  wind,
  humidity,
  forecast,
  onSearch,
}) => {
  const [searchCity, setSearchCity] = useState("");
  const [savedCities, setSavedCities] = useState<City[]>([]);
  const [newCity, setNewCity] = useState("");

  const fetchSavedCities = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setSavedCities(data);
    } catch (err) {
      console.error("Failed to fetch cities:", err);
    }
  };

  const handleAddCity = async () => {
    if (!newCity.trim()) return;
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ city: newCity }),
      });
      const saved = await res.json();

      setSavedCities((prev) => [...prev, saved]);
      setNewCity("");
    } catch (err) {
      console.error("Failed to save city:", err);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchCity.trim()) {
      onSearch(searchCity);
      setSearchCity("");
    }
  };

  useEffect(() => {
    fetchSavedCities();
  }, []);

  return (
    <div className={styles.card}>
      <form onSubmit={handleSubmit} className={styles.searchForm}>
        <input
          type="text"
          placeholder="Enter city name"
          value={searchCity}
          onChange={(e) => setSearchCity(e.target.value)}
          className={styles.searchInput}
        />
        <button type="submit" className={styles.searchButton}>
          Search
        </button>
      </form>

      <h2>{city}</h2>
      <img src={iconUrl} alt={description} />
      <p className={styles.temp}>{temperature}°C</p>
      <p className={styles.desc}>{description}</p>
      <div className={styles.details}>
        <p><strong>Wind:</strong> {wind} m/s</p>
        <p><strong>Humidity:</strong> {humidity}%</p>
      </div>

      {forecast && forecast.length > 0 && (
        <div className={styles.forecastContainer}>
          {forecast.map((day, idx) => (
            <div key={idx} className={styles.forecastDay}>
              <p><strong>{day.date}</strong></p>
              <img src={day.iconUrl} alt={day.description} />
              <p>{day.temperature}°C</p>
              <p>{day.description}</p>
            </div>
          ))}
        </div>
      )}

      <div className={styles.savedContainer}>
        <h3>Saved Cities</h3>

        <div className={styles.addCity}>
          <input
            type="text"
            placeholder="Add city"
            value={newCity}
            onChange={(e) => setNewCity(e.target.value)}
          />
          <button type="button" className={styles.addCity} onClick={handleAddCity}>Add City</button>
        </div>

        <ul className={styles.cityList}>
          {savedCities.map((c) => (
            <li key={c.id}>
              <button onClick={() => onSearch(c.city)}>{c.city}</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
