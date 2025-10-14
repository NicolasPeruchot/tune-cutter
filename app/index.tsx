import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { Modal, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { AudioControls } from "../components/AudioControls";
import { ProgressSlider } from "../components/ProgressSlider";
import { RangeSelector } from "../components/RangeSelector";
import { SpeedControl } from "../components/SpeedControl";
import { useAudioPlayer } from "../lib/useAudioPlayer";
import { styles } from "../styles/Index.styles";

export default function Index() {
  const [modalVisible, setModalVisible] = useState(false);
  const {
    audioFile,
    audioUrl,
    cachedFiles,
    currentSongName,
    speed,
    isPlaying,
    currentTime,
    duration,
    range,
    isLooping,
    soundRef,
    handleFileChange,
    loadFromCache,
    deleteCachedFile,
    handleSpeedChange,
    handleProgressChange,
    togglePlayPause,
    formatTime,
    shiftRange,
    setIsLooping,
    setRange,
    setCurrentTime,
  } = useAudioPlayer();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.appTitle}>TuneCutter</Text>
      <TouchableOpacity style={styles.addButton} onPress={handleFileChange}>
        <Ionicons name="add" size={24} color="white" />
      </TouchableOpacity>
      <TouchableOpacity style={styles.listButton} onPress={() => setModalVisible(true)}>
        <Ionicons name="list" size={24} color="white" />
      </TouchableOpacity>
      <View style={styles.content}>
        {!audioUrl ? (
          <Text style={styles.placeholderText}>Add a song and start working</Text>
        ) : (
          <>
            {currentSongName && (
              <Text style={styles.songTitle}>{currentSongName}</Text>
            )}
            <View style={styles.controls}>
              <AudioControls
                togglePlayPause={togglePlayPause}
                isPlaying={isPlaying}
                setIsLooping={setIsLooping}
                isLooping={isLooping}
                formatTime={formatTime}
                currentTime={currentTime}
                duration={duration}
              />
              <ProgressSlider
                currentTime={currentTime}
                duration={duration}
                onProgressChange={setCurrentTime}
                onSlidingComplete={handleProgressChange}
              />
              <RangeSelector
                range={range}
                duration={duration}
                shiftRange={shiftRange}
                setRange={setRange}
                formatTime={formatTime}
                currentTime={currentTime}
                soundRef={soundRef}
                setCurrentTime={setCurrentTime}
              />
              <SpeedControl
                speed={speed}
                onSpeedChange={handleSpeedChange}
              />
            </View>
          </>
        )}
      </View>
      <Modal
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Songs</Text>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Ionicons name="close" size={24} color="white" />
            </TouchableOpacity>
          </View>
          <ScrollView style={styles.modalContent}>
            {cachedFiles.map(file => (
              <View key={file.uri} style={styles.cachedFile}>
                <TouchableOpacity style={styles.fileItem} onPress={() => { loadFromCache(file.uri); setModalVisible(false); }}>
                  <Text style={styles.fileText}>{file.name.replace(/\.[^/.]+$/, "")}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => deleteCachedFile(file.uri)}>
                  <Ionicons name="trash" size={20} color="red" />
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>
        </View>
      </Modal>
    </ScrollView>
  );
}


