'use client';
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Play } from "lucide-react";

export default function AlbumPage() {
    const { id } = useParams();
    const [album, setAlbum] = useState(null);
    const [songs, setSongs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchAlbum() {
            setLoading(true);
            try {
                const albumRes = await fetch(`/api/albums/${id}`);
                if (!albumRes.ok) throw new Error("Failed to fetch album");

                const albumData = await albumRes.json();
                setAlbum(albumData);

                const songsRes = await fetch(`/api/notes?album_id=${id}`);
                if (!songsRes.ok) throw new Error("Failed to fetch songs");

                const songsData = await songsRes.json();
                // Sort songs by their index
                const sortedSongs = songsData.sort((a, b) => a.index - b.index);
                setSongs(sortedSongs);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchAlbum();
    }, [id]);

    function playSong(song) {
        if (typeof window !== "undefined") {
            if (!song.audio_path) {
                console.error("Song does not have a valid audio_path:", song);
                return;
            }
            window.dispatchEvent(
                new CustomEvent("play-track", {
                    detail: {
                        ...song,
                        album_name: song.album_name || "Unknown Album", // Ensure album_name is included
                        artist: song.artist || "Unknown Artist", // Ensure artist is included
                    },
                })
            );
        }
    }

    if (loading) return <p className="text-white">Loading album...</p>;
    if (error) return <p className="text-red-500">Error: {error}</p>;

    return (
        <div className="font-sans bg-black text-white min-h-screen">
            {/* Album Header */}
            <section className="bg-gradient-to-b from-green-500 to-black p-8">
                <div className="max-w-7xl mx-auto">
                    <h1 className="text-4xl font-bold mb-2">{album?.name}</h1>
                    <p className="text-gray-300">Created by User {album?.creator_id}</p>
                </div>
            </section>

            {/* Song List */}
            <section className="p-8">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-2xl font-bold mb-4">Songs</h2>
                    {songs.length === 0 ? (
                        <p className="text-gray-400">No songs in this album.</p>
                    ) : (
                        <ul className="space-y-4">
                            {songs.map((song) => (
                                <li
                                    key={song.id}
                                    className="p-4 bg-gray-800 rounded-lg flex items-center justify-between hover:bg-gray-700 transition"
                                >
                                    <div>
                                        <div className="font-medium">{song.title}</div>
                                        <div className="text-sm text-gray-400">{song.artist || "Unknown Artist"}</div>
                                        <div className="text-sm text-gray-400">{song.content}</div>
                                    </div>
                                    <button
                                        className="bg-green-500 hover:bg-green-600 text-black px-4 py-2 rounded-full"
                                        onClick={() => playSong(song)}
                                    >
                                        <Play size={18} />
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </section>
        </div>
    );
}
