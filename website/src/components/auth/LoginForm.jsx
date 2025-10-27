'use client';
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";

export default function LoginForm({ onClose }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const router = useRouter();
    const { login } = useUser();

    const handleLogin = async (e) => {
        e.preventDefault(); // Prevent default form submission behavior
        setMessage("");
        try {
            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();
            if (!res.ok) {
                setMessage(data.message || "Login failed");
                return;
            }

            setMessage("Login successful!");
            login(data.user); // Update the user context
            onClose(); // Close the modal
            router.push("/"); // Redirect to the homepage
        } catch (err) {
            console.error("Error during login:", err);
            setMessage("An error occurred. Please try again.");
        }
    };

    return (
        <form onSubmit={handleLogin}>
            <h1 className="text-2xl font-bold mb-6">Log In</h1>
            {message && <p className="mb-4 text-sm text-yellow-500">{message}</p>}
            <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2 rounded-md bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                />
            </div>
            <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Password</label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-2 rounded-md bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                />
            </div>
            <button
                type="submit"
                className="w-full bg-green-500 hover:bg-green-600 text-black font-bold py-2 rounded-md"
            >
                Log In
            </button>
        </form>
    );
}
