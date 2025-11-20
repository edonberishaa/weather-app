import React from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";

const SearchBar = ({ value, onChangeText, onSubmit }) => (
  <View style={styles.container}>
    <TextInput
      placeholder="Enter city"
      value={value}
      onChangeText={onChangeText}
      style={styles.input}
    />
    <Button title="Search" onPress={onSubmit} />
  </View>
);

const styles = StyleSheet.create({
  container: { flexDirection: "row", marginVertical: 10, alignItems: "center" },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    marginRight: 10,
    backgroundColor: "rgba(255,255,255,0.7)",
  },
});

export default SearchBar;
