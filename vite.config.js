import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      devOptions: {
        enabled: true, // Biar kita bisa test PWA-nya saat npm run dev
      },
      manifest: {
        name: "Offline Music Player",
        short_name: "MusicPlayer",
        description: "PWA Music Player dengan fitur lengkap",
        theme_color: "#111827", // Warna background status bar (bisa disesuaikan)
        background_color: "#ffffff",
        display: "standalone",
        icons: [
          // Nanti kamu bisa siapkan file icon di folder public/
          {
            src: "music-notes.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "music-notes.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,ico,png,svg}"], // Cache semua aset UI biar bisa offline
      },
    }),
  ],
});
