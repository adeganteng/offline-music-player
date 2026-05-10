import { create } from "zustand";

export const usePlayerStore = create((set) => ({
  currentSong: null,
  isPlaying: false,
  queue: [],
  volume: 1,
  playbackRate: 1,
  skipDuration: 10, // Default lompatan waktu: 10 detik

  setCurrentSong: (song) => set({ currentSong: song, isPlaying: true }),
  setIsPlaying: (status) => set({ isPlaying: status }),
  setQueue: (songs) => set({ queue: songs }),
  setVolume: (level) => set({ volume: level }),
  setPlaybackRate: (rate) => set({ playbackRate: rate }),

  // Fungsi baru untuk mengubah durasi skip
  setSkipDuration: (duration) => set({ skipDuration: duration }),

  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
}));
