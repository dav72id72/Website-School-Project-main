// src/app/liked/page.jsx

'use client';
import React from 'react';
import { Heart } from 'lucide-react';
import { useUser } from '../../context/UserContext'; 
// NOTE: Adjust the path to UserContext if needed

export default function LikedSongsPage() {
    const { likedSongs } = useUser();

    // ⭐️ NEW FUNCTION: Dispatches a custom event to tell the Player to play this song
    const handlePlaySong = (song) => {
        // 1. Dispatch the "set-playlist" event (Optional, but good practice to load the context)
        // If you want the player to only play songs from this list afterward:
        window.dispatchEvent(
            new CustomEvent("set-playlist", {
                detail: likedSongs,
            })
        );
        
        // 2. Dispatch the "play-track" event to start playing the clicked song
        window.dispatchEvent(
            new CustomEvent("play-track", {
                detail: song,
            })
        );
        console.log(`Now playing song from Liked Songs page: ${song.title}`);
    };

    return (
        <div className="p-8">
            <header className="flex items-end mb-8 bg-gradient-to-t from-gray-800 to-black p-4 rounded-lg">
                <Heart size={80} className="text-green-500 mr-4" fill="currentColor" />
                <div>
                    <h2 className="text-sm font-bold text-white/80 uppercase">Playlist</h2>
                    <h1 className="text-4xl sm:text-6xl font-extrabold text-white">Liked Songs</h1>
                    <p className="text-sm text-gray-400 mt-2">
                        {likedSongs?.length ?? 0} {likedSongs?.length === 1 ? 'song' : 'songs'}
                    </p>
                </div>
            </header>

            <main>
                {/* Display the list of songs */}
                <ul className="space-y-3">
                    {likedSongs?.length > 0 ? (
                        likedSongs.map((song, index) => (
                            <li 
                                key={song.id} 
                                // ⭐️ ADD CLICK HANDLER HERE
                                onClick={() => handlePlaySong(song)} 
                                className="flex items-center p-2 rounded-md hover:bg-gray-800 transition-colors cursor-pointer"
                            >
                                <span className="text-gray-400 w-8 text-center">{index + 1}</span>
                                <div className="flex-1 ml-4">
                                    <p className="text-white font-semibold">{song.title}</p>
                                    <p className="text-gray-400 text-sm">{song.artist ?? 'Unknown Artist'}</p>
                                </div>
                                {/* Display duration or other metadata here */}
                            </li>
                        ))
                    ) : (
                        <p className="text-gray-400 text-lg">You haven't liked any songs yet!</p>
                    )}
                </ul>
            </main>
        </div>
    );
}