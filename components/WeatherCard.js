import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";

const WeatherCard = ({ weather }) => {
  if (!weather) return null;

  const iconUrl = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`;

  return (
    <View style={styles.card}>
      <Text style={styles.city}>{weather.name}</Text>
      <Image source={{ uri: iconUrl }} style={styles.icon} />
      <Text style={styles.temp}>{weather.main.temp}°C</Text>
      <Text>Condition: {weather.weather[0].description}</Text>
      <Text>Humidity: {weather.main.humidity}%</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 20,
    marginVertical: 10,
    backgroundColor: "rgba(255,255,255,0.7)",
    borderRadius: 15,
    alignItems: "center",
  },
  city: { fontSize: 22, fontWeight: "bold" },
  icon: { width: 80, height: 80 },
  temp: { fontSize: 20, fontWeight: "600" },
});

export default WeatherCard;
