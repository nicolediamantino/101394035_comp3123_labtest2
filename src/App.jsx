import { useState, useEffect } from "react";
import { CloudSun } from "lucide-react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import WeatherDetails from "./components/WeatherDetails";
import { getWeather } from "./services/weatherService";
import "./App.css";

function App() {
  const [city, setCity] = useState("Toronto");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    const subscription = getWeather(city).subscribe({
      next: (data) => {
        setWeather(data);
        setLoading(false);
      },
      error: (err) => {
        setWeather(null);
        setError(
          err.response?.status === 404
            ? "City not found. Please try another city."
            : "Unable to retrieve weather data."
        );
        setLoading(false);
      },
    });

    return () => subscription.unsubscribe();
  }, [city]);

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <CloudSun size={32} />
          <h1>Weatherly</h1>
        </div>
        <p>Your daily weather companion</p>
      </header>

      <main className="dashboard">
        <SearchBar onSearch={setCity} />

        {loading && (
          <p className="message">Loading weather...</p>
        )}

        {error && (
          <p className="error-message">{error}</p>
        )}

        {!loading && !error && weather && (
          <div className="weather-layout">
            <WeatherCard weather={weather} />
            <WeatherDetails weather={weather} />
          </div>
        )}
      </main>

      <footer>
        Powered by OpenWeatherMap | COMP3123 Lab Test 2
      </footer>
    </div>
  );
}

export default App;