import { useNavigate } from "react-router-dom";
import { ChevronLeft, Trash2, Settings as SettingsIcon } from "lucide-react";
import { usePlayerStore } from "../store/usePlayerStore";
import { db } from "../db/db";

export default function Settings() {
  const navigate = useNavigate();
  const { skipDuration, setSkipDuration, setCurrentSong, setIsPlaying } =
    usePlayerStore();

  const handleClearData = async () => {
    const confirm = window.confirm(
      "Yakin mau hapus semua lagu? Data yang dihapus tidak bisa dikembalikan.",
    );
    if (confirm) {
      await db.songs.clear(); // Fungsi bawaan Dexie untuk mengosongkan tabel
      setCurrentSong(null);
      setIsPlaying(false);
      alert("Semua lagu berhasil dihapus dari penyimpanan lokal!");
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-50 dark:bg-gray-900 p-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => navigate(-1)}
          className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-sm"
        >
          <ChevronLeft size={24} className="text-gray-700 dark:text-gray-300" />
        </button>
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
          <SettingsIcon size={24} /> Pengaturan
        </h1>
      </div>

      <div className="space-y-6">
        {/* Skip Duration Setting */}
        <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
            Durasi Skip (Maju/Mundur)
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            Pilih durasi lompatan waktu saat tombol skip ditekan.
          </p>

          <div className="flex flex-wrap gap-4">
            {[5, 10, 15, 30].map((sec) => (
              <label
                key={sec}
                className="flex items-center gap-2 cursor-pointer bg-gray-50 dark:bg-gray-700 py-2 px-4 rounded-lg"
              >
                <input
                  type="radio"
                  name="skipDuration"
                  value={sec}
                  checked={skipDuration === sec}
                  onChange={() => setSkipDuration(sec)}
                  className="w-4 h-4 text-blue-600 accent-blue-600"
                />
                <span className="text-gray-700 dark:text-gray-300 font-medium">
                  {sec}s
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Storage Management */}
        <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-red-600 mb-2">
            Manajemen Memori
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            Lagu disimpan secara offline di browser. Hapus data ini jika memori
            penyimpanan perangkatmu mulai penuh.
          </p>
          <button
            onClick={handleClearData}
            className="flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-700 px-4 py-2 rounded-xl transition-colors font-semibold"
          >
            <Trash2 size={20} />
            Hapus Semua Lagu
          </button>
        </div>
      </div>
    </div>
  );
}
