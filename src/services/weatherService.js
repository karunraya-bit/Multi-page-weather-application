
import axios from "axios";

const API_URL =
  "https://api.openweathermap.org/data/2.5/weather";

export async function getCurrentWeather(city, unit, signal) {
  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;

  if (!apiKey) {
    throw new Error(
      "API key is missing. Check your .env file."
    );
  }

  const response = await axios.get(API_URL, {
    params: {
      q: city,
      appid: apiKey,
      units: unit,
    },
    signal,
  });

  return response.data;
}