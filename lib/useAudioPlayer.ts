import { Audio } from "expo-av";
import { getDocumentAsync } from "expo-document-picker";
import { useEffect, useRef, useState } from "react";
import { addFileFromUri, deleteSongByUri, loadCachedFiles, persistCachedFiles } from "./fileStore";

type CachedAsset = { uri: string; name?: string };

export function useAudioPlayer() {
  const [audioFile, setAudioFile] = useState<CachedAsset | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [currentSongName, setCurrentSongName] = useState<string | null>(null);
  const [cachedFiles, setCachedFiles] = useState<{ uri: string, name: string }[]>([]);
  const [speed, setSpeed] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [range, setRange] = useState([0, 0]);
  const [isLooping, setIsLooping] = useState(true);

  const soundRef = useRef<Audio.Sound | null>(null);

  const handleFileChange = async () => {
    try {
      const result = await getDocumentAsync({
        type: "audio/*",
        copyToCacheDirectory: true,
      });
      let file: CachedAsset | null = null;
      if ((result as any).assets && (result as any).assets[0]) {
        file = (result as any).assets[0] as CachedAsset;
      } else if ((result as any).uri) {
        file = { uri: (result as any).uri, name: (result as any).name } as CachedAsset;
      }
      if (file) {
        const stored = await addFileFromUri(file.uri, file.name);

        setAudioFile(file);
        setAudioUrl(stored.uri);
        setCurrentSongName((file.name || 'Unknown').replace(/\.[^/.]+$/, ""));
        try {
          const exists = cachedFiles.some(c => c.uri === stored.uri);
          const newFiles = exists ? cachedFiles : [...cachedFiles, { uri: stored.uri, name: stored.name }];
          setCachedFiles(newFiles);
          await persistCachedFiles(newFiles);
        } catch (err) {
          console.error("Error saving cached files:", err);
        }
        setIsPlaying(false);
        setCurrentTime(0);
        setDuration(0);
        if (soundRef.current) {
          await soundRef.current.unloadAsync();
        }
        const { sound } = await Audio.Sound.createAsync({ uri: stored.uri });
        soundRef.current = sound;
        const status = await sound.getStatusAsync();
        if (status.isLoaded) {
          const dur = status.durationMillis ? status.durationMillis / 1000 : 0;
          setDuration(dur);
          setRange([0, Math.min(10, dur)]);
        }
      }
    } catch (error) {
      console.error("Error picking file:", error);
    }
  };

  const loadFromCache = async (uri: string) => {
    try {
      const file = cachedFiles.find(c => c.uri === uri);
      setCurrentSongName(file ? file.name.replace(/\.[^/.]+$/, "") : 'Unknown');
      setAudioUrl(uri);
      setIsPlaying(false);
      setCurrentTime(0);
      setDuration(0);
      if (soundRef.current) {
        await soundRef.current.unloadAsync();
      }
      const { sound } = await Audio.Sound.createAsync({ uri });
      soundRef.current = sound;
      const status = await sound.getStatusAsync();
      if (status.isLoaded) {
        const dur = status.durationMillis ? status.durationMillis / 1000 : 0;
        setDuration(dur);
        setRange([0, Math.min(10, dur)]);
      }
    } catch (error) {
      console.error("Error loading from cache:", error);
    }
  };

  const deleteCachedFile = async (uri: string) => {
    try {
      // If the file is currently loaded into the player, unload it first
      if (audioUrl === uri && soundRef.current) {
        try {
          await soundRef.current.unloadAsync();
        } catch (err) {
          console.warn("Error unloading sound before delete:", err);
        }
        soundRef.current = null;
        setAudioUrl(null);
        setAudioFile(null);
        setCurrentSongName(null);
        setIsPlaying(false);
        setCurrentTime(0);
        setDuration(0);
      }
      try {
        await deleteSongByUri(uri);
        const files = await loadCachedFiles();
        setCachedFiles(files);
      } catch (err) {
        console.error("Error deleting song from store:", err);
      }
    } catch (error) {
      console.error("Error deleting file:", error);
    }
  };

  const handleSpeedChange = async (value: number) => {
    setSpeed(value);
    if (soundRef.current) {
      await soundRef.current.setRateAsync(value, true);
    }
  };

  const handleProgressChange = async (value: number) => {
    const length = range[1] - range[0];
    const newStart = Math.max(0, Math.min(value, duration - length));
    const newEnd = newStart + length;
    setRange([newStart, newEnd]);
    if (soundRef.current) {
      await soundRef.current.setPositionAsync(newStart * 1000);
      setCurrentTime(newStart);
    }
  };

  const togglePlayPause = async () => {
    if (soundRef.current) {
      const status = await soundRef.current.getStatusAsync();
      if (status.isLoaded) {
        if (isPlaying) {
          await soundRef.current.pauseAsync();
        } else {
          if (currentTime < range[0] || currentTime > range[1]) {
            await soundRef.current.setPositionAsync(range[0] * 1000);
          }
          await soundRef.current.playAsync();
        }
        setIsPlaying(!isPlaying);
      }
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const shiftRange = (direction: 'left' | 'right') => {
    const shiftAmount = range[1] - range[0];
    const newRange = direction === 'left'
      ? [Math.max(0, range[0] - shiftAmount), Math.max(0, range[1] - shiftAmount)]
      : [Math.min(duration - shiftAmount, range[0] + shiftAmount), Math.min(duration, range[1] + shiftAmount)];
    setRange(newRange);
    let newTime = currentTime;
    if (currentTime < newRange[0]) {
      newTime = newRange[0];
    } else if (currentTime > newRange[1]) {
      newTime = newRange[1];
    }
    if (newTime !== currentTime) {
      if (soundRef.current) {
        soundRef.current.setPositionAsync(newTime * 1000);
      }
      setCurrentTime(newTime);
    }
  };

  useEffect(() => {
    const loadCachedFilesFromStore = async () => {
      try {
        const files = await loadCachedFiles();
        setCachedFiles(files);
      } catch (err) {
        console.error("Error loading cached files:", err);
      }
    };
    loadCachedFilesFromStore();
    const setupAudio = async () => {
      await Audio.setAudioModeAsync({
        staysActiveInBackground: false,
        playsInSilentModeIOS: true,
        shouldDuckAndroid: true,
        playThroughEarpieceAndroid: false,
      });
    };
    setupAudio();

    return () => {
      if (soundRef.current) {
        soundRef.current.unloadAsync();
      }
    };
  }, []);

  useEffect(() => {
    const sound = soundRef.current;
    if (sound) {
      const onPlaybackStatusUpdate = (status: any) => {
        if (status.isLoaded) {
          const ct = status.positionMillis / 1000;
          setCurrentTime(ct);
          if (ct >= range[1]) {
            if (isLooping) {
              sound.setPositionAsync(range[0] * 1000);
              setCurrentTime(range[0]);
            } else {
              sound.pauseAsync();
              setIsPlaying(false);
            }
          }
        }
      };

      sound.setOnPlaybackStatusUpdate(onPlaybackStatusUpdate);

      return () => {
        sound.setOnPlaybackStatusUpdate(null);
      };
    }
  }, [range, isLooping]);

  return {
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
  };
}