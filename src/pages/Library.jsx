import { useNavigate } from "react-router-dom";
import { useRef } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { Plus, Music, Settings as SettingsIcon } from "lucide-react";
import { db } from "../db/db";
import { importSongsToDB } from "../utils/dbHelpers";
import { usePlayerStore } from "../store/usePlayerStore";

export default function Library() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const setCurrentSong = usePlayerStore((state) => state.setCurrentSong);

  // Ambil data lagu secara real-time dari Dexie
  const songs = useLiveQuery(() => db.songs.toArray()) || [];

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      await importSongsToDB(files);
      // Reset input setelah selesai
      e.target.value = null;
    }
  };

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6 mt-4">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
            Koleksi Musik
          </h1>
          <button
            onClick={() => navigate("/settings")}
            className="p-2 text-gray-500 hover:text-gray-800 dark:hover:text-white bg-gray-100 dark:bg-gray-800 rounded-full transition-colors"
          >
            <SettingsIcon size={20} />
          </button>
        </div>

        <input
          type="file"
          multiple
          accept="audio/*"
          className="hidden"
          ref={fileInputRef}
          onChange={handleFileChange}
        />
        <button
          onClick={handleUploadClick}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full shadow-lg transition-colors"
        >
          <Plus size={20} />
          <span>Tambah Lagu</span>
        </button>
      </div>

      {songs.length === 0 ? (
        <div className="text-center mt-20 text-gray-500">
          <Music size={48} className="mx-auto mb-4 opacity-50" />
          <p>Belum ada lagu. Klik tombol di atas untuk menambahkan!</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {songs.map((song) => (
            <li
              key={song.id}
              onClick={() => setCurrentSong(song)}
              className="flex items-center gap-4 p-3 bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md cursor-pointer transition-shadow"
            >
              <div className="w-12 h-12 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                {song.cover ? (
                  <img
                    src={song.cover}
                    alt={song.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    <Music size={24} />
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-base font-semibold text-gray-900 dark:text-white truncate">
                  {song.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                  {song.artist}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
