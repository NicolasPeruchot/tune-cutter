import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { styles } from "../styles/AudioControls.styles";

interface AudioControlsProps {
  togglePlayPause: () => void;
  isPlaying: boolean;
  setIsLooping: (looping: boolean) => void;
  isLooping: boolean;
  formatTime: (time: number) => string;
  currentTime: number;
  duration: number;
}

export function AudioControls({ togglePlayPause, isPlaying, setIsLooping, isLooping, formatTime, currentTime, duration }: AudioControlsProps) {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={togglePlayPause} activeOpacity={1}>
        <Ionicons name={isPlaying ? "pause" : "play"} size={24} color="white" />
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.button]}
        onPress={() => setIsLooping(!isLooping)}
        activeOpacity={1}
      >
        <Ionicons name={isLooping ? "repeat" : "arrow-forward"} size={24} color="white" />
      </TouchableOpacity>
      <Text style={styles.timeText}>
        {formatTime(currentTime)} / {formatTime(duration)}
      </Text>
    </View>
  );
}

