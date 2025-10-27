'use client';
import React, { useEffect, useState } from "react";
import NextLink from "next/link";
import { Play } from "lucide-react";

export default function Home() {
    const [albums, setAlbums] = useState([]);
    const [songs, setSongs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchData() {
            setLoading(true);
            try {
                const [albumsRes, songsRes] = await Promise.all([
                    fetch("/api/albums"),
                    fetch("/api/notes"),
                ]);

                if (!albumsRes.ok || !songsRes.ok) {
                    throw new Error("Failed to fetch data");
                }

                const albumsData = await albumsRes.json();
                const songsData = await songsRes.json();

                setAlbums(albumsData);
                setSongs(songsData);

                // Publish playlist for the persistent player
                if (typeof window !== "undefined") {
                    window.dispatchEvent(new CustomEvent("set-playlist", { detail: songsData }));
                }
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, []);

    function playSong(song) {
        if (typeof window !== "undefined") {
            window.dispatchEvent(new CustomEvent("play-track", { detail: song }));
        }
    }

    return (
        <div className="font-sans bg-black text-white min-h-screen">
            {/* Hero Section */}
            <section className="bg-gradient-to-b from-green-500 to-black p-8 pt-25">
                <div className="max-w-7xl mx-auto">
                    <h1 className="text-4xl font-bold mb-4">Welcome to Spotify Clone</h1>
                    <p className="text-lg text-gray-300">
                        Discover your favorite music and albums.
                    </p>
                </div>
            </section>

            {/* Featured Albums */}
            <section className="p-8">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-2xl font-bold mb-4">Featured Albums</h2>
                    {loading && <p>Loading albums...</p>}
                    {error && <p className="text-red-500">Error: {error}</p>}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {albums.map((album) => (
                            <NextLink
                                key={album.id}
                                href={`/albums/${album.id}`}
                                className="bg-gray-800 p-4 rounded-lg hover:bg-gray-700 transition"
                            >
                                <div className="font-semibold text-lg">{album.name}</div>
                                <div className="text-sm text-gray-400">
                                    Created by User {album.creator_id}
                                </div>
                            </NextLink>
                        ))}
                    </div>
                </div>
            </section>

            {/* Playlist */}
            <section className="p-8">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-2xl font-bold mb-4">Your Playlist</h2>
                    {loading && <p>Loading songs...</p>}
                    {songs.length === 0 && !loading && (
                        <p className="text-gray-400">No songs available.</p>
                    )}
                    <ul className="space-y-4">
                        {songs.map((song) => (
                            <li
                                key={song.id}
                                className="p-4 bg-gray-800 rounded-lg flex items-center justify-between hover:bg-gray-700 transition"
                            >
                                <div>
                                    <div className="font-medium">{song.title}</div>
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
                </div>
            </section>
        </div>
    );
}
