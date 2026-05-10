import { db } from "../db/db";
import { parseSongMetadata } from "./metadata";

export const importSongsToDB = async (files) => {
  const songPromises = Array.from(files).map(async (file) => {
    // Cek apakah file adalah audio
    if (!file.type.startsWith("audio/")) return;

    const metadata = await parseSongMetadata(file);
    if (metadata) {
      // Simpan ke db.songs
      await db.songs.add(metadata);
    }
  });

  // Tunggu semua file selesai diproses
  await Promise.all(songPromises);
  console.log("Semua lagu berhasil diimpor!");
};
