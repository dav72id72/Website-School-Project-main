'use client';
import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import Player from "@/components/ui/layout/Player"; // Correct import path

export default function Home() {
    const [items, setItems] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [uploadMsg, setUploadMsg] = useState(null);
    const [songName, setSongName] = useState("");
    const [description, setDescription] = useState("");
    const [albumName, setAlbumName] = useState("");
    const [artistName, setArtistName] = useState(""); // New state for artist name
    const [albums, setAlbums] = useState([]);
    const [newAlbumName, setNewAlbumName] = useState("");
    const [newAlbumImage, setNewAlbumImage] = useState(null); // State for album image
    const inputRef = useRef(null);

    async function fetchNotes() {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch('/api/notes');
            if (!res.ok) throw new Error(`Failed to fetch notes: ${res.status}`);
            const json = await res.json();

            // Ensure album_name is included for each note
            const notesWithAlbumName = json.map((note) => ({
                ...note,
                album_name: note.album_name || "Unknown Album", // Default to "Unknown Album" if missing
            }));

            setItems(notesWithAlbumName);
        } catch (e) {
            console.error("Error fetching notes:", e);
            setError(e.message);
            setItems([]);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchNotes();
    }, []);

    useEffect(() => {
        async function fetchAlbums() {
            try {
                const res = await fetch("/api/albums");
                if (!res.ok) throw new Error(`Failed to fetch albums: ${res.status}`);
                const json = await res.json();
                setAlbums(json);
            } catch (err) {
                console.error("Error fetching albums:", err);
                setError(err.message);
            }
        }
        fetchAlbums();
    }, []);

    async function handleUpload(file) {
        if (!file) {
            setUploadMsg("No file selected.");
            return;
        }
        setUploadMsg("Uploading...");
        const fd = new FormData();
        fd.append("file", file, file.name);
        fd.append("title", songName || file.name);
        fd.append("description", description || "");
        fd.append("album", albumName || "");
        fd.append("artist", artistName || "Unknown Artist"); // Include artist name

        try {
            const res = await fetch("/api/notes", { method: "POST", body: fd });
            let json;
            try {
                json = await res.json();
            } catch {
                throw new Error("Invalid JSON response");
            }
            if (!res.ok) {
                setUploadMsg("Upload failed: " + (json?.error ?? res.statusText));
                return;
            }
            setUploadMsg("Upload successful — reloading list.");
            setSongName("");
            setDescription("");
            setAlbumName("");
            setArtistName(""); // Reset artist name
            if (inputRef.current) inputRef.current.value = "";
            await fetchNotes();
        } catch (err) {
            console.error("Error uploading file:", err);
            setUploadMsg("Upload error: " + err.message);
        }
    }

    async function createAlbum() {
        try {
            const fd = new FormData();
            fd.append("name", newAlbumName);
            if (newAlbumImage) {
                fd.append("image", newAlbumImage); // Include album image
            }

            const res = await fetch("/api/albums", {
                method: "POST",
                body: fd,
            });
            let json;
            try {
                json = await res.json();
            } catch {
                throw new Error("Invalid JSON response");
            }
            if (!res.ok) throw new Error(json?.error || "Failed to create album");
            setAlbums([...albums, { id: json.id, name: newAlbumName, image_url: json.image_url }]);
            setNewAlbumName("");
            setNewAlbumImage(null);
        } catch (err) {
            console.error("Error creating album:", err);
            alert(`Error creating album: ${err.message}`);
        }
    }

    async function deleteSong(id) {
        try {
            const res = await fetch(`/api/notes/${id}`, { method: "DELETE" });
            if (!res.ok) throw new Error("Failed to delete song");
            setItems(items.filter((item) => item.id !== id));
        } catch (err) {
            console.error("Error deleting song:", err);
            alert(`Error deleting song: ${err.message}`);
        }
    }

    async function deleteAlbum(id) {
        try {
            const res = await fetch(`/api/albums/${id}`, { method: "DELETE" });
            if (!res.ok) throw new Error("Failed to delete album");
            setAlbums(albums.filter((album) => album.id !== id));
            await fetchNotes();
        } catch (err) {
            console.error("Error deleting album:", err);
            alert(`Error deleting album: ${err.message}`);
        }
    }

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

    return (
        <div className="font-sans items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
            <Player /> {/* Ensure the Player is always rendered */}
            <main className="flex flex-col gap-[24px] row-start-2 items-center sm:items-start w-full max-w-2xl">
                {/* Upload form */}
                <div className="flex flex-col gap-2 w-full">
                    <label className="text-sm font-medium">Song name</label>
                    <input
                        type="text"
                        value={songName}
                        placeholder="Name of the song"
                        onChange={(e) => setSongName(e.target.value)}
                        className="w-full rounded-md border px-3 py-2"
                    />

                    <label className="text-sm font-medium mt-2">Artist</label>
                    <input
                        type="text"
                        value={artistName}
                        placeholder="Artist name"
                        onChange={(e) => setArtistName(e.target.value)}
                        className="w-full rounded-md border px-3 py-2"
                    />

                    <label className="text-sm font-medium mt-2">Description</label>
                    <textarea
                        value={description}
                        placeholder="Short description"
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full rounded-md border px-3 py-2"
                    />

                    <label className="text-sm font-medium mt-2">Album</label>
                    <select
                        value={albumName}
                        onChange={(e) => setAlbumName(e.target.value)}
                        className="w-full rounded-md border px-3 py-2"
                    >
                        <option value="">Select an album</option>
                        {albums.map((album) => (
                            <option key={album.id} value={album.name}>
                                {album.name}
                            </option>
                        ))}
                    </select>

                    <div className="flex items-center gap-4 mt-2">
                        <input
                            ref={inputRef}
                            type="file"
                            accept="audio/*,.mp3,.wav,.m4a,.flac"
                            className="hidden"
                            onChange={(e) => {
                                const f = e.target.files?.[0];
                                if (f) {
                                    setUploadMsg(`Selected: ${f.name}`);
                                }
                            }}
                        />
                        <button
                            className="rounded-md border px-3 py-2"
                            onClick={() => inputRef.current?.click()}>
                            Select audio file
                        </button>

                        <button
                            className="rounded-md bg-primary text-primary-foreground px-4 py-2"
                            onClick={() => {
                                const file = inputRef.current?.files?.[0];
                                if (file) {
                                    handleUpload(file);
                                } else {
                                    inputRef.current?.click();
                                }
                            }}>
                            Upload
                        </button>

                        {uploadMsg && <div className="text-sm text-muted-foreground">{uploadMsg}</div>}
                    </div>
                </div>

                {/* Notes / uploaded songs list */}
                {loading ? (
                    <p>Loading notes...</p>
                ) : (
                    <>
                        {error && (
                            <p className="text-sm text-yellow-600">Error: {error}</p>
                        )}
                        <ul className="w-full space-y-3">
                            {items?.map((note) => (
                                <li key={note.id} className="p-3 border rounded flex flex-col gap-2">
                                    <div className="font-medium">{note.title ?? `Note ${note.id}`}</div>
                                    {note.content && <div className="text-sm text-gray-600">{note.content}</div>}
                                    <div className="text-sm text-blue-400">
                                        {note.album_name ? `Album: ${note.album_name}` : "No album"}
                                    </div>
                                    {note.audio_path && (
                                        <div>
                                            <button
                                                className="mt-2 bg-green-500 hover:bg-green-600 text-black px-4 py-2 rounded-full"
                                                onClick={() => playSong(note)}
                                            >
                                                Play
                                            </button>
                                        </div>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </>
                )}

                {/* Album creation form */}
                <div className="flex flex-col gap-2 w-full">
                    <label className="text-sm font-medium">Album name</label>
                    <input
                        type="text"
                        value={newAlbumName}
                        placeholder="Name of the album"
                        onChange={(e) => setNewAlbumName(e.target.value)}
                        className="w-full rounded-md border px-3 py-2"
                    />

                    <label className="text-sm font-medium mt-2">Album image</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setNewAlbumImage(e.target.files?.[0])}
                        className="w-full rounded-md border px-3 py-2"
                    />

                    <button
                        className="rounded-md bg-primary text-primary-foreground px-4 py-2 mt-2"
                        onClick={createAlbum}
                    >
                        Create Album
                    </button>
                </div>

                {/* Albums list */}
                <ul className="w-full space-y-3">
                    {albums.map((album) => (
                        <li key={album.id} className="p-3 border rounded flex items-center gap-4">
                            {album.image_url && (
                                <img
                                    src={album.image_url}
                                    alt={album.name}
                                    className="w-16 h-16 object-cover rounded"
                                />
                            )}
                            <div>
                                <div className="font-medium">{album.name}</div>
                            </div>
                        </li>
                    ))}
                </ul>
            </main>
        </div>
    );
}
