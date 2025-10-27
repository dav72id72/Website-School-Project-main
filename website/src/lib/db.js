import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

const dbFile = path.join(process.cwd(), "data", "database.db");
let db = null;

function openDb() {
  if (db) return db;
  fs.mkdirSync(path.dirname(dbFile), { recursive: true });
  db = new Database(dbFile);

  // Create tables if they don't exist
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS albums (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      creator_id INTEGER NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (creator_id) REFERENCES users (id)
    );
    CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      content TEXT,
      audio_path TEXT,
      artist TEXT,
      album_id INTEGER,
      "index" INTEGER, -- Added index field to track song order
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (album_id) REFERENCES albums (id)
    );
  `);

  // Check if the 'artist' column exists, and add it if it doesn't
  const columns = db.prepare("PRAGMA table_info(notes)").all();
  const artistColumnExists = columns.some((col) => col.name === "artist");
  if (!artistColumnExists) {
    db.exec("ALTER TABLE notes ADD COLUMN artist TEXT DEFAULT 'Unknown Artist'");
  }

  // Check if the 'index' column exists, and add it if it doesn't
  const indexColumnExists = columns.some((col) => col.name === "index");
  if (!indexColumnExists) {
    db.exec("ALTER TABLE notes ADD COLUMN 'index' INTEGER DEFAULT 0");
  }

  return db;
}

function replaceDbFromBuffer(buffer) {
  // Close existing connection if open
  if (db) {
    try { db.close(); } catch (e) {}
    db = null;
  }
  fs.mkdirSync(path.dirname(dbFile), { recursive: true });
  fs.writeFileSync(dbFile, buffer);
  // Reopen (will recreate tables if needed)
  return openDb();
}

export { openDb as getDb, replaceDbFromBuffer };
