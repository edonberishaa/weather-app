import React from "react";
import { StyleSheet } from "react-native";
import LottieView from "lottie-react-native";
import { LinearGradient } from "expo-linear-gradient";

const weatherAnimations = {
  Clear: require("../assets/animations/sun.json"),
  Clouds: require("../assets/animations/clouds.json"),
  Rain: require("../assets/animations/rain.json"),
  Snow: require("../assets/animations/snow.json"),
};

const backgroundColors = {
  Clear: ["#fceabb", "#f8b500"],
  Clouds: ["#d7dde8", "#aab6c3"],
  Rain: ["#4e91c9", "#2a5c8c"],
  Snow: ["#e0f7fa", "#b2ebf2"],
};

const AnimatedBackground = ({ weatherMain, children }) => {
  const animation =
    weatherAnimations[weatherMain] || weatherAnimations["Clear"];
  const colors = backgroundColors[weatherMain] || backgroundColors["Clear"];

  return (
    <LinearGradient colors={colors} style={styles.container}>
      <LottieView source={animation} autoPlay loop style={styles.lottie} />
      {children}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50, paddingHorizontal: 20 },
  lottie: { position: "absolute", width: "100%", height: "100%", zIndex: 0 },
});

export default AnimatedBackground;
