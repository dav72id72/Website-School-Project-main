import { NextResponse } from "next/server";
import { getDb } from "@/lib/db.js";

export async function DELETE(req, { params }) {
    const db = getDb();
    const { id } = params;

    try {
        const stmt = db.prepare("DELETE FROM notes WHERE id = ?");
        const result = stmt.run(id);

        if (result.changes === 0) {
            return NextResponse.json({ message: "Song not found" }, { status: 404 });
        }

        return NextResponse.json({ message: "Song deleted successfully" });
    } catch (err) {
        return NextResponse.json({ message: err.message }, { status: 500 });
    }
}

export async function GET(req, { params }) {
    const db = getDb();
    const { id } = params;

    try {
        const note = db.prepare(`
            SELECT notes.*, albums.name AS album_name
            FROM notes
            LEFT JOIN albums ON notes.album_id = albums.id
            WHERE notes.id = ?
        `).get(id);

        if (!note) {
            return NextResponse.json({ message: "Note not found" }, { status: 404 });
        }

        return NextResponse.json(note);
    } catch (err) {
        console.error("Error fetching note:", err);
        return NextResponse.json({ message: err.message }, { status: 500 });
    }
}
