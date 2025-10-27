'use client';
import React, { useEffect } from "react";
import { useUser } from "@/context/UserContext";

export default function ProfilePage() {
    const { user, logout } = useUser();

    useEffect(() => {
        if (!user) {
            logout(); // Centralized redirection logic
        }
    }, [user, logout]);

    if (!user) {
        return null;
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
            <div className="bg-gray-800 p-8 rounded-lg shadow-md w-full max-w-md">
                <h1 className="text-2xl font-bold mb-6">Profile</h1>
                <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">Name</label>
                    <p className="text-lg">{user.name}</p>
                </div>
                <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <p className="text-lg">{user.email}</p>
                </div>
                <button
                    onClick={logout}
                    className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-2 rounded-md mt-6"
                >
                    Log Out
                </button>
            </div>
        </div>
    );
}
