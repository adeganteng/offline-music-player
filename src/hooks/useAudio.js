import { useEffect, useState } from "react";
import { usePlayerStore } from "../store/usePlayerStore";

// Bikin instance audio di luar hook (Singleton) biar lagunya nggak tabrakan
const audio = new Audio();

export const useAudio = () => {
  const {
    currentSong,
    isPlaying,
    volume,
    playbackRate,
    setIsPlaying,
    skipDuration,
  } = usePlayerStore();

  // State untuk Progress Bar
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  // 1. Handle pergantian lagu
  useEffect(() => {
    if (currentSong?.file) {
      // Bikin URL sementara dari Blob/File
      const url = URL.createObjectURL(currentSong.file);
      audio.src = url;
      audio.load();

      if (isPlaying) {
        audio.play().catch((e) => console.error("Playback failed:", e));
      }
    }

    // Cleanup URL object saat komponen unmount atau lagu ganti untuk mencegah memory leak
    return () => {
      if (currentSong?.file) {
        URL.revokeObjectURL(audio.src);
      }
    };
  }, [currentSong]); // eslint-disable-line react-hooks/exhaustive-deps

  // 2. Handle Play/Pause
  useEffect(() => {
    if (isPlaying) {
      audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  }, [isPlaying, setIsPlaying]);

  // 3. Handle Volume & Speed
  useEffect(() => {
    audio.volume = volume;
    audio.playbackRate = playbackRate;
  }, [volume, playbackRate]);

  // 4. Handle Progress & Duration (Update UI setiap detik)
  useEffect(() => {
    const updateTime = () => setProgress(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);

    // Kalau lagu habis, otomatis pause (Nanti bisa diubah jadi auto-next)
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", updateDuration);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", updateDuration);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [setIsPlaying]);

  // 5. Handle Media Session (Lockscreen & Notification Bar Control)
  useEffect(() => {
    if ("mediaSession" in navigator && currentSong) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: currentSong.title,
        artist: currentSong.artist,
        album: currentSong.album,
        artwork: [
          {
            src: currentSong.cover || "/placeholder.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      });

      navigator.mediaSession.setActionHandler("play", () => setIsPlaying(true));
      navigator.mediaSession.setActionHandler("pause", () =>
        setIsPlaying(false),
      );
      navigator.mediaSession.setActionHandler("seekbackward", () =>
        // eslint-disable-next-line react-hooks/immutability
        skip(-skipDuration),
      );
      navigator.mediaSession.setActionHandler("seekforward", () =>
        skip(skipDuration),
      );
    }
  }, [currentSong, isPlaying, skipDuration, setIsPlaying]);

  // 6. Fungsi Helper Navigasi
  const skip = (seconds) => {
    // Math.min & Math.max memastikan skip tidak lewat dari 0 atau durasi total lagu
    audio.currentTime = Math.min(
      Math.max(audio.currentTime + seconds, 0),
      audio.duration || 0,
    );
  };

  const seek = (time) => {
    audio.currentTime = time;
  };

  return { audio, skip, seek, progress, duration };
};
