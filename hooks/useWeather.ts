import { useEffect, useState } from "react";
import * as Location from "expo-location";

export default function useWeather() {

  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [permissionDenied, setPermissionDenied] = useState(false);

  const API_KEY = "498a2d1b0901ed6a360d9fa36c54dbdb";



  // --------------- DEMANDE DE PERMISSION GPS ---------------
  const requestLocation = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      setPermissionDenied(true);
      setLoading(false);
      return;
    }

    setPermissionDenied(false);

    const location = await Location.getCurrentPositionAsync({});
    fetchWeather(location.coords.latitude, location.coords.longitude);
  };

  // --------------- FETCH METEO AVEC COORDONNÉES GPS ---------------...
  const fetchWeather = async (lat,  lon) => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=fr`
      );
      const data = await res.json();

      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/onecall?lat=${lat}&lon=${lon}&exclude=current,minutely,daily,alerts&appid=${API_KEY}&units=metric&lang=fr`
      );
      const forecastData = await forecastRes.json();

      setWeather({
         temp: data.main.temp,
        humidity: data.main.humidity,
        wind: data.wind.speed,
        desc: data.weather[0].description,
        icon: data.weather[0].icon,
        city: data.name,
      });

      setForecast(forecastData.hourly || []);
   
    } catch (error) {
      console.log(error);
    }

    setLoading(false);
  };




return {
  weather,
  forecast,
  loading,
  permissionDenied,
  requestLocation



  
}
}
