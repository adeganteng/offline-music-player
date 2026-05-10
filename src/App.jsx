import { Routes, Route } from "react-router-dom";
import Library from "./pages/Library";
import FullPlayer from "./pages/FullPlayer";
import Settings from "./pages/Settings";
import MiniPlayer from "./components/MiniPlayer";

function App() {
  return (
    <div className="flex flex-col h-screen bg-gray-50 dark:bg-gray-900 overflow-hidden">
      {/* Area Utama (Scrollable) */}
      <main className="flex-1 overflow-y-auto pb-24">
        {/* pb-24 penting agar konten paling bawah nggak tertutup MiniPlayer */}
        <Routes>
          <Route path="/" element={<Library />} />
          <Route path="/player" element={<FullPlayer />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </main>

      {/* Global Mini Player di posisi fixed paling bawah */}
      <div className="fixed bottom-0 left-0 right-0 z-50">
        <MiniPlayer />
      </div>
    </div>
  );
}

export default App;
