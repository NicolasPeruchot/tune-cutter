import Slider from "@react-native-community/slider";
import React from "react";
import { View } from "react-native";
import { styles } from "../styles/ProgressSlider.styles";

interface ProgressSliderProps {
  currentTime: number;
  duration: number;
  onProgressChange: (value: number) => void;
  onSlidingComplete?: (value: number) => void;
}

export function ProgressSlider({ currentTime, duration, onProgressChange, onSlidingComplete }: ProgressSliderProps) {
  return (
    <View style={styles.container}>
      <Slider
        value={currentTime}
        // update UI as the user moves the thumb
        onValueChange={onProgressChange}
        // commit the change (update range start / seek) when the user releases the thumb
        onSlidingComplete={onSlidingComplete}
        maximumValue={duration}
        minimumValue={0}
        step={1}
        style={styles.slider}
      />
    </View>
  );
}

