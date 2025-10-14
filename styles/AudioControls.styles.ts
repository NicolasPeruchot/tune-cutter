import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  button: {
    backgroundColor: "#888888",
    padding: 12,
    borderRadius: 8,
    marginRight: 8,
  },
  activeButton: {
    backgroundColor: "#666666",
  },
  timeText: {
    fontSize: 14,
    color: "white",
    marginLeft: 8,
  },
});