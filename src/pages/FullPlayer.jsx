import { useNavigate } from "react-router-dom";
import {
  ChevronDown,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Settings2,
} from "lucide-react";
import { usePlayerStore } from "../store/usePlayerStore";
import { useAudio } from "../hooks/useAudio";
import { formatTime } from "../utils/formatTime";

export default function FullPlayer() {
  const navigate = useNavigate();
  const { currentSong, isPlaying, togglePlay, playbackRate, setPlaybackRate } =
    usePlayerStore();
  const { skip, seek, progress, duration } = useAudio();

  if (!currentSong) {
    return (
      <div className="flex h-full items-center justify-center">
        <p className="text-gray-500">Pilih lagu dari Library dulu bro!</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-gray-50 dark:bg-gray-900 px-6 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={() => navigate(-1)}
          className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-sm"
        >
          <ChevronDown size={24} className="text-gray-700 dark:text-gray-300" />
        </button>
        <span className="text-xs font-semibold tracking-widest text-gray-500 uppercase">
          Now Playing
        </span>
        <div className="w-10"></div> {/* Spacer */}
      </div>

      {/* Cover Art */}
      <div className="flex-1 flex items-center justify-center mb-8">
        <div
          className={`w-64 h-64 sm:w-80 sm:h-80 rounded-2xl shadow-2xl overflow-hidden transition-transform duration-500 ${isPlaying ? "scale-100" : "scale-95"}`}
        >
          <img
            src={currentSong.cover || "/placeholder.png"}
            alt="Cover"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Song Info */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white truncate">
          {currentSong.title}
        </h2>
        <p className="text-gray-500 dark:text-gray-400 truncate mt-1">
          {currentSong.artist}
        </p>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <input
          type="range"
          min="0"
          max={duration || 100}
          value={progress}
          onChange={(e) => seek(Number(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-blue-600"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-2 font-medium">
          <span>{formatTime(progress)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Main Controls */}
      <div className="flex items-center justify-center gap-8 mb-8">
        <button
          onClick={() => skip(-10)}
          className="text-gray-600 dark:text-gray-400 hover:text-blue-600 transition"
        >
          <SkipBack size={32} />
          <span className="text-[10px] block mt-1 font-bold">-10s</span>
        </button>

        <button
          onClick={togglePlay}
          className="w-20 h-20 flex items-center justify-center bg-blue-600 text-white rounded-full shadow-xl hover:bg-blue-700 hover:scale-105 transition-all active:scale-95"
        >
          {isPlaying ? (
            <Pause size={36} fill="currentColor" />
          ) : (
            <Play size={36} fill="currentColor" className="ml-2" />
          )}
        </button>

        <button
          onClick={() => skip(10)}
          className="text-gray-600 dark:text-gray-400 hover:text-blue-600 transition"
        >
          <SkipForward size={32} />
          <span className="text-[10px] block mt-1 font-bold">+10s</span>
        </button>
      </div>

      {/* Speed Control (Playback Rate) */}
      <div className="flex items-center justify-center gap-4 text-sm bg-white dark:bg-gray-800 py-3 px-6 rounded-2xl shadow-sm w-fit mx-auto">
        <Settings2 size={18} className="text-gray-500" />
        <span className="font-semibold text-gray-700 dark:text-gray-300">
          Speed:
        </span>
        <select
          value={playbackRate}
          onChange={(e) => setPlaybackRate(Number(e.target.value))}
          className="bg-transparent font-bold text-blue-600 outline-none cursor-pointer"
        >
          <option value="0.5">0.5x</option>
          <option value="0.75">0.75x</option>
          <option value="1">1.0x (Normal)</option>
          <option value="1.25">1.25x</option>
          <option value="1.5">1.5x</option>
          <option value="2">2.0x</option>
        </select>
      </div>
    </div>
  );
}
