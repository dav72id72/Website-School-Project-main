'use client';
import React, { useEffect, useState } from "react";
import Link from "next/link";

export default function AlbumsPage() {
    const [albums, setAlbums] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchAlbums() {
            setLoading(true);
            setError(null);
            try {
                const res = await fetch("/api/albums");
                if (!res.ok) throw new Error(`Failed to fetch albums: ${res.status}`);
                const data = await res.json();
                setAlbums(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchAlbums();
    }, []);

    if (loading) return <p>Loading albums...</p>;
    if (error) return <p className="text-red-500">Error: {error}</p>;

    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-4">Albums</h1>
            {albums.length === 0 ? (
                <p>No albums available.</p>
            ) : (
                <ul className="space-y-3">
                    {albums.map((album) => (
                        <li key={album.id} className="p-3 border rounded flex justify-between items-center">
                            <Link href={`/albums/${album.id}`} className="font-medium text-blue-500 hover:underline">
                                {album.name}
                            </Link>
                            <div className="text-xs text-gray-500">Created by User {album.creator_id}</div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
