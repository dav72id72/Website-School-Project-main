import { NextResponse } from "next/server";
import { getDb } from "@/lib/db.js";
import { getUserFromRequest } from "@/lib/auth"; // Utility to get the logged-in user
import fs from "fs";
import path from "path";

export async function POST(req) {
    const db = getDb();
    const user = await getUserFromRequest(req); // Get the logged-in user

    if (!user) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
    }

    try {
        const form = await req.formData();
        const file = form.get("file");
        const title = form.get("title");
        const description = form.get("description");
        const artist = form.get("artist") || "Unknown Artist"; // Ensure artist is set
        const albumName = form.get("album");
        let albumId = null;

        if (!file || !title) {
            return NextResponse.json({ message: "File and title are required" }, { status: 400 });
        }

        if (albumName) {
            const existingAlbum = db.prepare("SELECT id FROM albums WHERE name = ?").get(albumName);
            if (existingAlbum) {
                albumId = existingAlbum.id;
            } else {
                const albumStmt = db.prepare("INSERT INTO albums (name, creator_id) VALUES (?, ?)");
                const albumInfo = albumStmt.run(albumName, user.id);
                albumId = albumInfo.lastInsertRowid;
            }
        }

        const buffer = Buffer.from(await file.arrayBuffer());
        const publicMusicDir = path.join(process.cwd(), "public", "music");
        fs.mkdirSync(publicMusicDir, { recursive: true });

        const originalName = file.name || "upload";
        const safeName = originalName.replace(/[^\w.\-()+ ]/g, "_");
        const filename = `${Date.now()}_${safeName}`;
        const filePath = path.join(publicMusicDir, filename);

        fs.writeFileSync(filePath, buffer);

        const audioPath = `/music/${filename}`;
        const stmt = db.prepare("INSERT INTO notes (title, content, audio_path, artist, album_id) VALUES (?, ?, ?, ?, ?)");
        const info = stmt.run(title, description, audioPath, artist, albumId);

        return NextResponse.json({ message: "File uploaded successfully", id: info.lastInsertRowid, path: audioPath });
    } catch (err) {
        console.error("Error uploading file:", err);
        return NextResponse.json({ message: err.message }, { status: 500 });
    }
}
