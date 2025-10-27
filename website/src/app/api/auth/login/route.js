import { NextResponse } from "next/server";
import { getDb } from "@/lib/db.js";
import bcrypt from "bcryptjs";

export async function POST(req) {
    const db = getDb();
    try {
        const { email, password } = await req.json();

        if (!email || !password) {
            return NextResponse.json({ message: "Email and password are required" }, { status: 400 });
        }

        // Validate email format
        if (!/\S+@\S+\.\S+/.test(email)) {
            return NextResponse.json({ message: "Invalid email format" }, { status: 400 });
        }

        // Check if the user exists
        const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
        if (!user) {
            return NextResponse.json({ message: "Invalid email or password" }, { status: 401 });
        }

        // Compare the provided password with the hashed password in the database
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return NextResponse.json({ message: "Invalid email or password" }, { status: 401 });
        }

        // Return a success response with user data
        return NextResponse.json({
            message: "Login successful",
            user: { id: user.id, name: user.name, email: user.email },
        });
    } catch (err) {
        console.error("Error during login:", err);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}
