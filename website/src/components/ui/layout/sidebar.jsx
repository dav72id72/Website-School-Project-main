// src/components/ui/layout/sidebar.jsx

"use client";
import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Heart, Music } from "lucide-react";
import Link from "next/link";
import { useUser } from '../../../context/UserContext'; 

export default function Sidebar({ playlists }) {
    const [collapsed, setCollapsed] = useState(false);
    const { likedSongs } = useUser(); // Get the list of liked songs

    const playLikedPlaylist = () => {
        if (!likedSongs || likedSongs.length === 0) return;
        
        // Dispatch the "set-playlist" event to make the Liked Songs the current playlist
        window.dispatchEvent(
            new CustomEvent("set-playlist", {
                detail: likedSongs,
            })
        );
        // Then dispatch the "play-track" event to start the first song
        window.dispatchEvent(
             new CustomEvent("play-track", {
                 detail: likedSongs[0], // Start playing the first song
             })
         );
    };

    return (
        <aside
            className={`fixed top-5 left-0 h-full bg-black text-white transition-all ${
                collapsed ? "w-16" : "w-64"
            }`}
        >
            {/* Sidebar Header (omitted) */}
            <div className="flex items-center justify-between p-4 border-b border-gray-700">
                {!collapsed && <h2 className="text-lg font-bold">Spotify Clone</h2>}
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="text-gray-400 hover:text-white"
                >
                    {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                </button>
            </div>

            {/* Navigation (Home, Search, etc. - assumed to be here) */}

            <div className=" p-4 pt-0">
                <h3 className="text-sm font-semibold text-gray-400 uppercase mb-2">
                    LIBRARY
                </h3>
                <ul className="space-y-2">
                    <li 
                        // You can set onClick to navigate to /liked or just use the Link
                        className="flex items-center gap-2"
                    >
                        {/* Navigate to the Liked Songs Page (src/app/liked/page.jsx) */}
                        <Link
                            href="/liked"
                            className="flex items-center gap-2 text-gray-300 hover:text-white truncate w-full"
                        >
                            {/* Heart icon will be the primary icon */}
                            <Heart size={16} className="text-green-500" fill="currentColor" />
                            {!collapsed && (
                                <>
                                    <span className="text-sm font-semibold">Liked Songs</span>
                                    {/* Display song count (like Spotify does) */}
                                    <span className="text-xs text-gray-500 ml-auto">
                                        {likedSongs?.length ?? 0}
                                    </span>
                                </>
                            )}
                        </Link>
                    </li>
                </ul>
            </div>

            <div className="p-4 border-t border-gray-800">
                <h3 className="text-sm font-semibold text-gray-400 uppercase mb-2">
                    PLAYLISTS
                </h3>
                <ul className="space-y-2">
                    {playlists.map((playlist) => (
                        <li key={playlist.id} className="flex items-center gap-2">
                            <Music size={16} className="text-blue-500" />
                            {!collapsed && (
                                <Link
                                    href={`/playlists/${playlist.id}`}
                                    className="text-sm text-gray-300 hover:text-white truncate"
                                >
                                    {playlist.name}
                                </Link>
                            )}
                        </li>
                    ))}
                </ul>
            </div>
        </aside>
    );
}