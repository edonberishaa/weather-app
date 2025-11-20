import React from "react";
import { View, Text, StyleSheet, FlatList, Image } from "react-native";

const ForecastCard = ({ forecast }) => {
  if (!forecast) return null;

  const dailyForecast = forecast.list.filter((item) =>
    item.dt_txt.includes("12:00:00")
  );

  return (
    <FlatList
      horizontal
      data={dailyForecast}
      keyExtractor={(item) => item.dt.toString()}
      contentContainerStyle={{ paddingVertical: 10 }}
      renderItem={({ item }) => {
        const iconUrl = `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`;
        return (
          <View style={styles.card}>
            <Text style={styles.date}>
              {new Date(item.dt_txt).toDateString().slice(0, 10)}
            </Text>
            <Image source={{ uri: iconUrl }} style={styles.icon} />
            <Text style={styles.temp}>{item.main.temp}°C</Text>
            <Text>{item.weather[0].description}</Text>
          </View>
        );
      }}
    />
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 15,
    marginHorizontal: 5,
    backgroundColor: "rgba(255,255,255,0.5)",
    borderRadius: 15,
    alignItems: "center",
    width: 120,
  },
  icon: { width: 50, height: 50 },
  temp: { fontWeight: "600" },
  date: { fontSize: 12, marginBottom: 5 },
});

export default ForecastCard;
