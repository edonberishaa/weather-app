import React, { useState } from "react";
import { ScrollView, Alert, ActivityIndicator, StyleSheet } from "react-native";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastCard from "./components/ForecastCard";
import AnimatedBackground from "./components/AnimatedBackground";
import { getCurrentWeather, getForecast } from "./services/weatherAPI";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!city.trim()) {
      Alert.alert("Error", "Please enter a city name");
      return;
    }

    try {
      setLoading(true);

      const [weatherData, forecastData] = await Promise.all([
        getCurrentWeather(city),
        getForecast(city),
      ]);

      console.log("Current Weather:", weatherData);
      console.log("Forecast:", forecastData);

      setWeather(weatherData);
      setForecast(forecastData);
    } catch (error) {
      console.error("Error fetching weather data:", error);
      Alert.alert(
        "Error",
        "Failed to fetch weather data. Check the city name or internet connection."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatedBackground weatherMain={weather?.weather[0]?.main}>
      <ScrollView contentContainerStyle={styles.container}>
        <SearchBar
          value={city}
          onChangeText={setCity}
          onSubmit={handleSearch}
        />
        {loading && <ActivityIndicator size="large" color="#fff" />}
        <WeatherCard weather={weather} />
        <ForecastCard forecast={forecast} />
      </ScrollView>
    </AnimatedBackground>
  );
}

const styles = StyleSheet.create({
  container: { paddingBottom: 50 },
});
