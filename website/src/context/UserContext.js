// src/context/UserContext.js

'use client';
import React, { createContext, useState, useContext, useEffect } from "react"; 
import { useRouter } from "next/navigation";

const UserContext = createContext();

export function UserProvider({ children }) {
    const [user, setUser] = useState(null);
    // Initialize likedSongs as an empty array
    const [likedSongs, setLikedSongs] = useState([]); 
    const router = useRouter();

    const login = (userData) => {
        setUser(userData);
        localStorage.setItem("user", JSON.stringify(userData));
        // In a real app, you would load likedSongs from the server here
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("user");
        setLikedSongs([]); // Clear liked songs on logout
        router.push("/");
    };

    useEffect(() => {
        function handleLikedPlaylistUpdate(event) {
            // event.detail contains the entire new list of liked songs
            setLikedSongs(event.detail);
            console.log("Context Updated: Liked Songs list changed. New count:", event.detail.length);
        }

        // The Player component dispatches 'liked-playlist-updated'
        window.addEventListener('liked-playlist-updated', handleLikedPlaylistUpdate);

        return () => {
            window.removeEventListener('liked-playlist-updated', handleLikedPlaylistUpdate);
        };
    }, []); // Empty dependency array means this runs once on mount

    return (
        // This makes the list available to any component using useUser()
        <UserContext.Provider value={{ user, login, logout, likedSongs, setLikedSongs }}> 
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    return useContext(UserContext);
}