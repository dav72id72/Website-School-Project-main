import { NextResponse } from "next/server";
import { getDb } from "@/lib/db.js";
import { getUserFromRequest } from "@/lib/auth"; // Import user authentication utility

// GET /api/albums → returns all albums
export async function GET(req) {
  const db = getDb();
  const albums = db.prepare("SELECT * FROM albums ORDER BY created_at DESC").all();
  return NextResponse.json(albums);
}

// POST /api/albums → creates a new album
export async function POST(req) {
  const db = getDb();
  try {
    const user = await getUserFromRequest(req); // Get the logged-in user
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const { name } = await req.json();
    if (!name) {
      return NextResponse.json({ error: "Missing album name" }, { status: 400 });
    }

    const stmt = db.prepare("INSERT INTO albums (name, creator_id) VALUES (?, ?)");
    const info = stmt.run(name, user.id);

    return NextResponse.json({ id: info.lastInsertRowid });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

// DELETE /api/albums/:id → deletes an album if the user is the creator
export async function DELETE(req, { params }) {
  const db = getDb();
  const { id } = params;
  const { creatorId } = await req.json();

  const album = db.prepare("SELECT * FROM albums WHERE id = ?").get(id);
  if (!album) {
    return NextResponse.json({ error: "Album not found" }, { status: 404 });
  }

  if (album.creator_id !== creatorId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  db.prepare("DELETE FROM albums WHERE id = ?").run(id);
  db.prepare("DELETE FROM notes WHERE album_id = ?").run(id);

  return NextResponse.json({ success: true });
}
