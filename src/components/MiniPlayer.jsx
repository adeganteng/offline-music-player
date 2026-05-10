import { Play, Pause, SkipBack, SkipForward } from "lucide-react";
import { usePlayerStore } from "../store/usePlayerStore";
import { useAudio } from "../hooks/useAudio";
import { useNavigate } from "react-router-dom";

export default function MiniPlayer() {
  const navigate = useNavigate();
  const { currentSong, isPlaying, togglePlay, skipDuration } = usePlayerStore();
  const { skip } = useAudio(); // Menjalankan engine audio di background

  // Kalau nggak ada lagu yang dipilih, jangan tampilkan apa-apa
  if (!currentSong) return null;

  return (
    <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border-t border-gray-200 dark:border-gray-700 shadow-lg px-4 py-3 pb-safe">
      <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
        {/* Info Lagu */}
        <div
          className="flex items-center gap-3 flex-1 min-w-0 cursor-pointer"
          onClick={() => navigate("/player")}
        >
          <div
            className="w-10 h-10 bg-gray-200 rounded-md overflow-hidden flex-shrink-0 animate-spin-slow"
            style={{ animationPlayState: isPlaying ? "running" : "paused" }}
          >
            <img
              src={currentSong.cover || "/placeholder.png"} // Ganti dengan path logo app kamu nanti
              alt="cover"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white truncate">
              {currentSong.title}
            </h4>
            <p className="text-xs text-gray-500 truncate">
              {currentSong.artist}
            </p>
          </div>
        </div>

        {/* Kontrol Player */}
        <div className="flex items-center gap-4 text-gray-800 dark:text-gray-200">
          <button
            onClick={() => skip(-skipDuration)}
            className="hover:text-blue-500 transition-colors"
          >
            <SkipBack size={24} />
          </button>

          <button
            onClick={togglePlay}
            className="w-10 h-10 flex items-center justify-center bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-transform active:scale-95"
          >
            {isPlaying ? (
              <Pause size={20} fill="currentColor" />
            ) : (
              <Play size={20} fill="currentColor" className="ml-1" />
            )}
          </button>

          <button
            onClick={() => skip(skipDuration)}
            className="hover:text-blue-500 transition-colors"
          >
            <SkipForward size={24} />
          </button>
        </div>
      </div>
    </div>
  );
}
