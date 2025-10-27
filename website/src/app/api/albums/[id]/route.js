import { NextResponse } from "next/server";
import { getDb } from "@/lib/db.js";
import { getUserFromRequest } from "@/lib/auth"; // Utility to get the logged-in user

export async function DELETE(req, { params }) {
    const db = getDb();
    const { id } = params;

    try {
        if (!id) {
            return NextResponse.json({ message: "Album ID is required" }, { status: 400 });
        }

        const album = db.prepare("SELECT * FROM albums WHERE id = ?").get(id);
        if (!album) {
            return NextResponse.json({ message: "Album not found" }, { status: 404 });
        }

        const user = await getUserFromRequest(req); // Get the logged-in user
        if (!user || album.creator_id !== user.id) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
        }

        db.prepare("DELETE FROM notes WHERE album_id = ?").run(id);
        db.prepare("DELETE FROM albums WHERE id = ?").run(id);

        return NextResponse.json({ message: "Album and its songs deleted successfully" });
    } catch (err) {
        console.error("Error deleting album:", err);
        return NextResponse.json({ message: err.message }, { status: 500 });
    }
}

export async function PATCH(req, { params }) {
    const db = getDb();
    const { id } = params;

    try {
        if (!id) {
            return NextResponse.json({ message: "Album ID is required" }, { status: 400 });
        }

        const album = db.prepare("SELECT * FROM albums WHERE id = ?").get(id);
        if (!album) {
            return NextResponse.json({ message: "Album not found" }, { status: 404 });
        }

        const user = await getUserFromRequest(req); // Get the logged-in user
        if (!user || album.creator_id !== user.id) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
        }

        const { name, description, image_url } = await req.json(); // Include image_url
        db.prepare("UPDATE albums SET name = ?, description = ?, image_url = ? WHERE id = ?").run(name, description, image_url, id);

        return NextResponse.json({ message: "Album updated successfully" });
    } catch (err) {
        console.error("Error updating album:", err);
        return NextResponse.json({ message: err.message }, { status: 500 });
    }
}

export async function POST(req, { params }) {
    const db = getDb();
    const { id } = params;

    try {
        if (!id) {
            return NextResponse.json({ message: "Album ID is required" }, { status: 400 });
        }

        const album = db.prepare("SELECT * FROM albums WHERE id = ?").get(id);
        if (!album) {
            return NextResponse.json({ message: "Album not found" }, { status: 404 });
        }

        const user = await getUserFromRequest(req); // Get the logged-in user
        if (!user || album.creator_id !== user.id) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
        }

        const { title, content, audio_path, artist } = await req.json();
        if (!title || !audio_path) {
            return NextResponse.json({ message: "Title and audio_path are required" }, { status: 400 });
        }

        // Determine the next index for the song in the album
        const maxIndex = db
            .prepare("SELECT MAX(`index`) AS max_index FROM notes WHERE album_id = ?")
            .get(id)?.max_index || 0;
        const nextIndex = maxIndex + 1;

        db.prepare(
            "INSERT INTO notes (title, content, audio_path, artist, album_id, `index`) VALUES (?, ?, ?, ?, ?, ?)"
        ).run(title, content, audio_path, artist || "Unknown Artist", id, nextIndex);

        return NextResponse.json({ message: "Note added successfully" });
    } catch (err) {
        console.error("Error adding note:", err);
        return NextResponse.json({ message: err.message }, { status: 500 });
    }
}

export async function GET(req, context) {
    const db = getDb();
    const params = await context.params; // Await the params promise
    const { id } = params;

    try {
        if (!id) {
            return NextResponse.json({ message: "Album ID is required" }, { status: 400 });
        }

        const album = db.prepare(`
            SELECT albums.*, users.name AS creator_name
            FROM albums
            LEFT JOIN users ON albums.creator_id = users.id
            WHERE albums.id = ?
        `).get(id);

        if (!album) {
            return NextResponse.json({ message: "Album not found" }, { status: 404 });
        }

        return NextResponse.json(album);
    } catch (err) {
        console.error("Error fetching album:", err);
        return NextResponse.json({ message: err.message }, { status: 500 });
    }
}
