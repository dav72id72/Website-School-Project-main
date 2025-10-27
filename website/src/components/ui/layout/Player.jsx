"use client";

import React, { useEffect, useRef, useState } from "react";

import {
  Play as PlayIcon,
  Pause as PauseIcon,
  SkipBack as SkipBackIcon,
  SkipForward as SkipForwardIcon,
  Volume2 as VolumeIcon,
  VolumeX as VolumeXIcon,
} from "lucide-react";

export default function Player() {
  const [track, setTrack] = useState(null);

  const [playing, setPlaying] = useState(false);

  const [progress, setProgress] = useState(0);

  const [volume, setVolume] = useState(1);

  const [muted, setMuted] = useState(false);

  const audioRef = useRef(null);

  useEffect(() => {
    function onPlayTrack(e) {
      const payload = e?.detail;

      if (!payload || !payload.audio_path) {
        console.error("Invalid track payload or missing audio_path:", payload);

        return;
      }

      setTrack(payload);

      setPlaying(true);
    }

    window.addEventListener("play-track", onPlayTrack);

    return () => {
      window.removeEventListener("play-track", onPlayTrack);
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    if (track) {
      audio.src = track.audio_path || "";

      audio.volume = muted ? 0 : volume;

      if (playing) {
        audio.play().catch((err) => console.error("Error playing audio:", err));
      } else {
        audio.pause();
      }
    } else {
      audio.pause();
    }
  }, [track, playing, volume, muted]);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    function onTimeUpdate() {
      setProgress((audio.currentTime / audio.duration) * 100 || 0);
    }

    function onEnded() {
      setPlaying(false);

      setProgress(0);
    }

    audio.addEventListener("timeupdate", onTimeUpdate);

    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);

      audio.removeEventListener("ended", onEnded);
    };
  }, []);

  function formatTime(seconds) {
    if (!isFinite(seconds)) return "0:00";

    const m = Math.floor(seconds / 60);

    const s = Math.floor(seconds % 60).toString().padStart(2, "0");

    return `${m}:${s}`;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-black/95 border-t border-white/10 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
        {/* Track Info */}
        <div className="flex items-center gap-3 min-w-[220px]">
          <div className="w-14 h-14 bg-gradient-to-br from-gray-700 to-gray-900 rounded-md flex items-center justify-center overflow-hidden">
            <div className="w-12 h-12 bg-black/60 rounded-sm flex items-center justify-center text-xs text-white/80">
              {track?.title ? track.title.charAt(0).toUpperCase() : "♪"}
            </div>
          </div>

          <div className="flex flex-col truncate">
            <div className="text-sm text-white font-semibold truncate">
              {track?.title ?? "No track selected"}
            </div>

            <div className="text-xs text-gray-400 truncate">
              {track?.artist ?? "Unknown Artist"}
            </div>

            <div className="text-xs text-blue-400 truncate">
              {track?.album_name ? `Album: ${track.album_name}` : "No album"}
            </div>
          </div>
        </div>

        {/* Controls */}

        <div className="flex-1 flex items-center justify-center gap-5">
          <button
            aria-label="Rewind"
            className="text-white/80 hover:text-white"
            onClick={() => {
              const audio = audioRef.current;

              if (audio) audio.currentTime = Math.max(0, audio.currentTime - 10);
            }}
          >
            <SkipBackIcon size={20} />
          </button>

          <button
            aria-label={playing ? "Pause" : "Play"}
            className="bg-white text-black rounded-full w-12 h-12 flex items-center justify-center"
            onClick={() => setPlaying((prev) => !prev)}
          >
            {playing ? <PauseIcon size={22} /> : <PlayIcon size={22} />}
          </button>

          <button
            aria-label="Forward"
            className="text-white/80 hover:text-white"
            onClick={() => {
              const audio = audioRef.current;

              if (audio)
                audio.currentTime = Math.min(
                  audio.duration || 0,

                  audio.currentTime + 10
                );
            }}
          >
            <SkipForwardIcon size={20} />
          </button>
        </div>

        {/* Volume */}

        <div className="flex items-center gap-3">
          <button
            aria-label={muted ? "Unmute" : "Mute"}
            className="text-white/80 hover:text-white"
            onClick={() => setMuted((prev) => !prev)}
          >
            {muted ? <VolumeXIcon size={20} /> : <VolumeIcon size={20} />}
          </button>

          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={muted ? 0 : volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-24"
          />
        </div>
      </div>

      <audio ref={audioRef} />
    </div>
  );
}
