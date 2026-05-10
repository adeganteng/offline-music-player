import { parseBlob } from "music-metadata";

export const parseSongMetadata = async (file) => {
  try {
    const metadata = await parseBlob(file);
    const { common, format } = metadata;

    // Ambil cover art jika ada
    let coverUrl = null;
    if (common.picture && common.picture.length > 0) {
      const blob = new Blob([common.picture[0].data], {
        type: common.picture[0].format,
      });
      coverUrl = URL.createObjectURL(blob);
    }

    return {
      title: common.title || file.name.replace(/\.[^/.]+$/, ""), // Hapus ekstensi .mp3 jika judul kosong
      artist: common.artist || "Unknown Artist",
      album: common.album || "Unknown Album",
      duration: format.duration || 0,
      cover: coverUrl,
      file: file, // Simpan file aslinya (Blob) untuk diputar nanti
    };
  } catch (error) {
    console.error("Error parsing metadata:", error);
    return null;
  }
};
