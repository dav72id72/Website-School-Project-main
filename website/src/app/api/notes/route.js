import { NextResponse } from "next/server";
import { getDb } from "@/lib/db.js";
import fs from "fs";
import path from "path";

// GET /api/notes → returns all notes
export async function GET(req) {
  const db = getDb();
  const url = new URL(req.url);
  const albumId = url.searchParams.get("album_id");

  try {
    let notes;
    if (albumId) {
      notes = db.prepare("SELECT * FROM notes WHERE album_id = ? ORDER BY created_at DESC").all(albumId);
    } else {
      notes = db.prepare("SELECT * FROM notes ORDER BY created_at DESC").all();
    }

    return NextResponse.json(notes);
  } catch (err) {
    console.error("Error fetching notes:", err);
    return NextResponse.json({ message: err.message }, { status: 500 });
  }
}

// POST /api/notes → accepts multipart/form-data (audio file + title + description) or JSON
export async function POST(req) {
  const db = getDb();
  const contentType = (req.headers.get("content-type") || "").toLowerCase();

  if (contentType.includes("multipart/form-data")) {
    try {
      const form = await req.formData();
      const file = form.get("file");
      const titleRaw = form.get("title");
      const descRaw = form.get("description");

      if (!file || typeof file.arrayBuffer !== "function") {
        return NextResponse.json({ ok: false, error: "No file uploaded" }, { status: 400 });
      }

      const title = titleRaw ? String(titleRaw) : (file.name || "Untitled");
      const description = descRaw ? String(descRaw) : "";

      const buffer = Buffer.from(await file.arrayBuffer());
      const publicMusicDir = path.join(process.cwd(), "public", "music");
      fs.mkdirSync(publicMusicDir, { recursive: true });

      const originalName = file.name || "upload";
      const safeName = originalName.replace(/[^\w.\-()+ ]/g, "_");
      const filename = `${Date.now()}_${safeName}`;
      const filePath = path.join(publicMusicDir, filename);

      fs.writeFileSync(filePath, buffer);

      // Ensure audio_path column exists (non-fatal if it already does)
      try {
        db.prepare("ALTER TABLE notes ADD COLUMN audio_path TEXT").run();
      } catch (e) {
        // column likely exists — ignore
      }

      const audioPath = `/music/${filename}`;
      const albumName = form.get("album");
      let albumId = null;

      if (albumName) {
        const existingAlbum = db.prepare("SELECT id FROM albums WHERE name = ?").get(albumName);
        if (existingAlbum) {
          albumId = existingAlbum.id;
        } else {
          const albumStmt = db.prepare("INSERT INTO albums (name, creator_id) VALUES (?, ?)");
          const albumInfo = albumStmt.run(albumName, 1); // Assuming creator_id = 1 for now
          albumId = albumInfo.lastInsertRowid;
        }
      }

      const stmt = db.prepare("INSERT INTO notes (title, content, audio_path, album_id) VALUES (?, ?, ?, ?)");
      const info = stmt.run(title, description, audioPath, albumId);

      return NextResponse.json({ ok: true, id: info.lastInsertRowid, path: audioPath });
    } catch (err) {
      return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
    }
  }

  // Fallback: expect JSON { title, content }
  try {
    const { title, content } = await req.json();
    const stmt = db.prepare("INSERT INTO notes (title, content) VALUES (?, ?)");
    const info = stmt.run(title, content);
    return NextResponse.json({ id: info.lastInsertRowid });
  } catch (err) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}
