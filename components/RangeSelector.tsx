import { Ionicons } from "@expo/vector-icons";
import Slider from "@react-native-community/slider";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { styles } from "../styles/RangeSelector.styles";

interface RangeSelectorProps {
  range: number[];
  duration: number;
  shiftRange: (direction: 'left' | 'right') => void;
  setRange: (range: number[]) => void;
  formatTime: (time: number) => string;
  currentTime: number;
  soundRef: React.RefObject<any>;
  setCurrentTime: (time: number) => void;
}

export function RangeSelector({ range, duration, shiftRange, setRange, formatTime, currentTime, soundRef, setCurrentTime }: RangeSelectorProps) {

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {formatTime(range[0])} - {formatTime(range[1])}
      </Text>
      <View style={styles.header}>
         <TouchableOpacity style={styles.shiftButton} onPress={() => shiftRange('left')}>
           <Ionicons name="chevron-back" size={24} color="white" />
         </TouchableOpacity>
        <View style={styles.sliderContainer}>
          <Slider
            value={range[1] - range[0]}
            onValueChange={(length) => {
              const newEnd = Math.min(duration, range[0] + length);
              setRange([range[0], newEnd]);
            }}
            maximumValue={10}
            minimumValue={0.5}
            step={0.1}
            style={styles.headerSlider}
          />
        </View>
         <TouchableOpacity style={styles.shiftButton} onPress={() => shiftRange('right')}>
           <Ionicons name="chevron-forward" size={24} color="white" />
         </TouchableOpacity>
      </View>
    </View>
  );
}

