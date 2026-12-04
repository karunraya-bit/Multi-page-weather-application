
import axios from "axios";
import { useEffect, useState } from "react";


const API_KEY = "8ea98e878e635478d8f1c994eb692b73";
function Home() {

  const [city, setCity] = useState("Kathmandu");

  // Retrieve the saved temperature preference.
  const [unit, setUnit] = useState(() => {
    const savedUnit = localStorage.getItem("weather-unit");

    return savedUnit === "imperial" ? "imperial" : "metric";
  });

  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const cities = [
    "Kathmandu",
    "London",
    "Tokyo",
    "New York",
    "Sydney",
    "Singapore"
  ];

  // Save the selected temperature unit.
  useEffect(() => {
    localStorage.setItem("weather-unit", unit);
  }, [unit]);

  // Fetch weather whenever the city or unit changes.
  useEffect(() => {

    const controller = new AbortController();

    const fetchWeatherData = async () => {

      setLoading(true);
      setError("");
      setWeather(null);

      try {

        const response = await axios.get(
          "https://api.openweathermap.org/data/2.5/weather",
          {
            params: {
              q: city,
              appid: API_KEY,
              units: unit
            },
            signal: controller.signal
          }
        );

        setWeather(response.data);

        console.log("Selected City:", city);
        console.log("Measurement System:", unit);
        console.log("Weather Data:", response.data);
        console.log("Weather Metrics:", response.data.main);

      } catch (err) {

        if (controller.signal.aborted) return;

        console.error(
          "Weather API Error:",
          err.response?.data || err.message
        );

        setError(
          err.response?.data?.message ||
          "Unable to retrieve weather information."
        );

        setWeather(null);

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }

      }

    };

    fetchWeatherData();

    return () => {
      controller.abort();
    };

  }, [city, unit]);

  // Switch between Celsius and Fahrenheit.
  const toggleUnit = () => {

    setUnit((currentUnit) =>
      currentUnit === "metric" ? "imperial" : "metric"
    );

  };

  // Set the correct temperature unit.
  const temperatureUnit =
    unit === "metric" ? "°C" : "°F";

  // Prepare additional weather metrics.
  const metrics = weather ? [

    {
      label: "Feels Like",
      value: `${weather.main.feels_like.toFixed(1)} ${temperatureUnit}`,
      icon: "🌡",
      description: "Perceived temperature"
    },

    {
      label: "Humidity",
      value: `${weather.main.humidity}%`,
      icon: "💧",
      description: "Moisture in the air"
    },

    {
      label: "Wind Speed",
      value: `${weather.wind.speed} ${unit === "metric" ? "m/s" : "mph"}`,
      icon: "🌬",
      description: "Current wind speed"
    },

    {
      label: "Pressure",
      value: `${weather.main.pressure} hPa`,
      icon: "◉",
      description: "Atmospheric pressure"
    },

    {
      label: "Visibility",
      value: weather.visibility != null
        ? `${(weather.visibility / 1000).toFixed(1)} km`
        : "N/A",
      icon: "◎",
      description: "Visible distance"
    },

    {
      label: "Cloudiness",
      value: `${weather.clouds.all}%`,
      icon: "☁",
      description: "Cloud coverage"
    },

    {
      label: "Minimum Temperature",
      value: `${weather.main.temp_min.toFixed(1)} ${temperatureUnit}`,
      icon: "↓",
      description: "Lowest recorded temperature"
    },

    {
      label: "Maximum Temperature",
      value: `${weather.main.temp_max.toFixed(1)} ${temperatureUnit}`,
      icon: "↑",
      description: "Highest recorded temperature"
    }

  ] : [];

  return (

    <section className="panel">

      {/* Dashboard heading */}

      <div className="page-heading">

        <p className="dashboard-label">
          WEATHER OVERVIEW
        </p>

        <h1>Weather Dashboard</h1>

        <p>
          Explore current weather conditions around the world.
        </p>

      </div>

      {/* City and temperature controls */}

      <div className="weather-controls">

        <div className="field-group">

          <label htmlFor="city-select">
            Select City
          </label>

          <select
            id="city-select"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          >

            {cities.map((cityName) => (

              <option key={cityName} value={cityName}>
                {cityName}
              </option>

            ))}

          </select>

        </div>

        <button
          type="button"
          className="primary-button"
          onClick={toggleUnit}
          aria-pressed={unit === "imperial"}
        >

          {unit === "metric" ? "Switch to °F" : "Switch to °C"}

        </button>

      </div>

      {/* Loading message */}

      {loading && (

        <div className="loading-container" role="status">

          <div className="loading-spinner"></div>

          <p>Loading weather information...</p>

        </div>

      )}

      {/* Error message */}

      {error && (

        <p className="error-message" role="alert">
          {error}
        </p>

      )}

      {/* Main weather information */}

      {weather && (

        <div key={`${city}-${unit}`} className="weather-content">

          <section className="weather-card">

            <div className="weather-top">

              <div>

                <p className="eyebrow">
                  CURRENT WEATHER
                </p>

                <h2>
                  {weather.name}, {weather.sys.country}
                </h2>

                <p className="condition">
                  {weather.weather[0].description}
                </p>

              </div>

              <img
                className="weather-icon"
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                alt={weather.weather[0].description}
              />

            </div>

            <div className="main-temperature">

              <h2>
                {weather.main.temp.toFixed(1)}
                {temperatureUnit}
              </h2>

              <p>
                {weather.weather[0].main}
              </p>

            </div>

            {/* Minimum and maximum temperature range */}

            <div className="temperature-range">

              <span>
                Minimum: {weather.main.temp_min.toFixed(1)} {temperatureUnit}
              </span>

              <span>
                Maximum: {weather.main.temp_max.toFixed(1)} {temperatureUnit}
              </span>

            </div>

          </section>

          {/* Additional weather metrics */}

          <section className="details-section">

            <div className="details-heading">

              <h2>Weather Details</h2>

              <p>
                More information about current conditions.
              </p>

            </div>

            <div className="metrics-grid">

              {metrics.map((metric, index) => (

                <div
                  className="metric-card"
                  key={metric.label}
                  style={{
                    animationDelay: `${index * 0.08}s`
                  }}
                >

                  <div className="metric-icon">
                    {metric.icon}
                  </div>

                  <div>

                    <span className="metric-label">
                      {metric.label}
                    </span>

                    <h3>
                      {metric.value}
                    </h3>

                    <p className="metric-description">
                      {metric.description}
                    </p>

                  </div>

                </div>

              ))}

            </div>

          </section>

        </div>

      )}

    </section>

  );

}

export default Home;
