import { View, Text, StyleSheet } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>SmartMed</Text>
      <Text style={styles.subtitle}>Scaffold Test</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#3b82f6"
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "white"
  },
  subtitle: {
    fontSize: 16,
    color: "white",
    marginTop: 8
  }
});
