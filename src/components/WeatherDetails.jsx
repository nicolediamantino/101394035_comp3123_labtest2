import {
  Droplets,
  Wind,
  Gauge,
  Eye,
  Sunrise,
  Sunset,
  Cloud,
  Compass,
} from "lucide-react";

function WeatherDetails({ weather }) {
  const formatTime = (timestamp) => {
    return new Date(
      (timestamp + weather.timezone) * 1000
    ).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      timeZone: "UTC",
    });
  };

  const details = [
    {
      label: "Humidity",
      value: `${weather.main.humidity}%`,
      icon: Droplets,
    },
    {
      label: "Wind Speed",
      value: `${Math.round(weather.wind.speed * 3.6)} km/h`,
      icon: Wind,
    },
    {
      label: "Pressure",
      value: `${weather.main.pressure} hPa`,
      icon: Gauge,
    },
    {
      label: "Visibility",
      value: `${weather.visibility / 1000} km`,
      icon: Eye,
    },
    {
      label: "Sunrise",
      value: formatTime(weather.sys.sunrise),
      icon: Sunrise,
    },
    {
      label: "Sunset",
      value: formatTime(weather.sys.sunset),
      icon: Sunset,
    },
    {
      label: "Cloudiness",
      value: `${weather.clouds.all}%`,
      icon: Cloud,
    },
    {
      label: "Wind Direction",
      value: `${weather.wind.deg}°`,
      icon: Compass,
    },
  ];

  return (
    <div className="weather-details">
      {details.map(({ label, value, icon: Icon }) => (
        <div className="detail-card" key={label}>
          <div className="detail-label">
            <Icon size={20} />
            <span>{label}</span>
          </div>
          <h3>{value}</h3>
        </div>
      ))}
    </div>
  );
}

export default WeatherDetails;