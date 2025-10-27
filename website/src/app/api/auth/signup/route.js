import { NextResponse } from "next/server";
import { getDb } from "@/lib/db.js";
import bcrypt from "bcryptjs"; // Updated to use bcryptjs

export async function POST(req) {
    const db = getDb();
    try {
        const { name, email, password } = await req.json();

        if (!name || !email || !password) {
            return NextResponse.json({ message: "All fields are required" }, { status: 400 });
        }

        if (name.length < 3) {
            return NextResponse.json({ message: "Name must be at least 3 characters long" }, { status: 400 });
        }

        // Check if the email is already registered
        const existingUser = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
        if (existingUser) {
            return NextResponse.json({ message: "Email is already registered" }, { status: 400 });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert the new user into the database
        const stmt = db.prepare(
            "INSERT INTO users (name, email, password) VALUES (?, ?, ?)"
        );
        const result = stmt.run(name, email, hashedPassword);

        return NextResponse.json({ message: "User registered successfully", id: result.lastInsertRowid });
    } catch (err) {
        console.error("Error during signup:", err);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}
