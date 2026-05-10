import Dexie from "dexie";

export const db = new Dexie("MusicPlayerDB");

// Mendefinisikan tabel dan index yang bisa dicari (searchable)
db.version(1).stores({
  songs: "++id, title, artist, album", // File audio aslinya (Blob) akan disimpan juga di record ini
  playlists: "++id, name",
  settings: "key",
});
