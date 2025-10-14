import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  shiftButton: {
    padding: 8,
  },
  sliderContainer: {
    flex: 1,
    marginHorizontal: 8,
  },
  headerSlider: {
    width: "100%",
    height: 40,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: "white",
    textAlign: "center",
  },
  inputs: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  inputGroup: {
    flex: 1,
    alignItems: "center",
  },
  inputLabel: {
    fontSize: 12,
    color: "#666",
    marginBottom: 4,
  },
  inputValue: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 8,
    borderRadius: 6,
    width: 80,
    textAlign: "center",
    backgroundColor: "#f9f9f9",
  },
  slidersContainer: {
    marginTop: 8,
  },
  sliderGroup: {
    marginBottom: 16,
  },
  sliderLabel: {
    fontSize: 14,
    color: "#333",
    marginBottom: 4,
  },
  slider: {
    width: "100%",
    height: 40,
  },
  closeButton: {
    alignSelf: "center",
    padding: 8,
    backgroundColor: "#f0f0f0",
    borderRadius: 4,
  },
  closeText: {
    fontSize: 14,
    color: "#007AFF",
  },
  setStartButton: {
    padding: 10,
    backgroundColor: "#e6f0ff",
    borderRadius: 4,
    marginBottom: 16,
    alignItems: "center",
  },
  setStartText: {
    color: "#007AFF",
    fontSize: 14,
  },
});