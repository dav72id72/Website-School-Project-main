'use client';
import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupForm({ onClose }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const router = useRouter();

    const handleSignup = async (e) => {
        e.preventDefault(); // Prevent default form submission behavior
        setMessage("");
        try {
            const res = await fetch("/api/auth/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, password }),
            });

            const data = await res.json();
            if (!res.ok) {
                setMessage(data.message || "Signup failed");
                return;
            }

            setMessage("Signup successful! You can now log in.");
            onClose(); // Close the modal
            router.push("/login"); // Redirect to login page
        } catch (err) {
            console.error("Error during signup:", err);
            setMessage("An error occurred. Please try again.");
        }
    };

    return (
        <form onSubmit={handleSignup}>
            <h1 className="text-2xl font-bold mb-6">Sign Up</h1>
            {message && <p className="mb-4 text-sm text-yellow-500">{message}</p>}
            <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Name</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2 rounded-md bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                />
            </div>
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
                Sign Up
            </button>
        </form>
    );
}
