import { MapPin } from "lucide-react";

function WeatherCard({ weather }) {
  const icon = weather.weather[0].icon;

  return (
    <div className="weather-card">
      <div className="location">
        <MapPin size={22} />
        <h2>
          {weather.name}, {weather.sys.country}
        </h2>
      </div>

      <img
        src={`https://openweathermap.org/img/wn/${icon}@4x.png`}
        alt={weather.weather[0].description}
        className="weather-icon"
      />

      <h1 className="temperature">
        {Math.round(weather.main.temp)}°C
      </h1>

      <p className="condition">
        {weather.weather[0].description}
      </p>

      <p>
        Feels like {Math.round(weather.main.feels_like)}°C
      </p>

      <div className="min-max">
        <span>H: {Math.round(weather.main.temp_max)}°</span>
        <span>L: {Math.round(weather.main.temp_min)}°</span>
      </div>
    </div>
  );
}

export default WeatherCard;