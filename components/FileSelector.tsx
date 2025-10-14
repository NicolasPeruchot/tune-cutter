import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import * as DocumentPicker from "expo-document-picker";
import { styles } from "../styles/FileSelector.styles";

interface FileSelectorProps {
  onFileChange: () => void;
  audioFile: DocumentPicker.DocumentPickerAsset | null;
}

export function FileSelector({ onFileChange, audioFile }: FileSelectorProps) {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={onFileChange}>
        <Text style={styles.buttonText}>Select Audio File</Text>
      </TouchableOpacity>
      {audioFile && (
        <Text style={styles.fileName}>Selected: {audioFile.name}</Text>
      )}
    </View>
  );
}

