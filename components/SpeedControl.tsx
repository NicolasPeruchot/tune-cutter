import Slider from "@react-native-community/slider";
import React from "react";
import { Text, TouchableOpacity, useWindowDimensions, View } from "react-native";
import { styles } from "../styles/SpeedControl.styles";

interface SpeedControlProps {
  speed: number;
  onSpeedChange: (value: number) => void;
}

export function SpeedControl({ speed, onSpeedChange }: SpeedControlProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>
          Playback Speed: {Math.round(speed * 100)}%
        </Text>
        <TouchableOpacity style={styles.resetButton} onPress={() => onSpeedChange(1)}>
          <Text style={styles.resetText}>Reset to 100%</Text>
        </TouchableOpacity>
      </View>
      <Slider
        value={speed}
        onValueChange={onSpeedChange}
        maximumValue={1.75}
        minimumValue={0.25}
        step={0.01}
        style={{ width: Math.min(useWindowDimensions().width - 40, 320), height: 40 }}
      />
    </View>
  );
}

