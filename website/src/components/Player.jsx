"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  Play as PlayIcon,
  Pause as PauseIcon,
  SkipBack as SkipBackIcon,
  SkipForward as SkipForwardIcon,
  Shuffle as ShuffleIcon,
  Repeat as RepeatIcon,
  Volume2 as VolumeIcon,
  VolumeX as VolumeXIcon,
  Heart as HeartIcon,  
  ListMusic as PlaylistIcon, 
} from "lucide-react";
import { useRouter } from "next/navigation"; 
import { useUser } from '../context/UserContext'; 

export default function Player() {
  const [track, setTrack] = useState(null);
  const [playlist, setPlaylist] = useState([]);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0); 
  const [duration, setDuration] = useState(0); 
  const [volume, setVolume] = useState(1);
  const [prevVolume, setPrevVolume] = useState(1); 
  const [muted, setMuted] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [loop, setLoop] = useState(false);
  const audioRef = useRef(null);
  const progressRef = useRef(null); 

  const router = useRouter();

  const { likedSongs } = useUser();

  const isLiked = track ? likedSongs.some((t) => t.id === track.id) : false;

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

    function onSetPlaylist(e) {
      const payload = e?.detail;
      if (Array.isArray(payload)) {
        setPlaylist(payload);
      }
    }

    window.addEventListener("play-track", onPlayTrack);
    window.addEventListener("set-playlist", onSetPlaylist);

    return () => {
      window.removeEventListener("play-track", onPlayTrack);
      window.removeEventListener("set-playlist", onSetPlaylist);

    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (track) {
      audio.pause();
      audio.currentTime = 0;
      audio.src = track.audio_path || "";

      if (playing) {
        audio
          .play()
          .catch((err) => console.error("Error playing audio:", err));
      }
    }
  }, [track, playing]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = muted ? 0 : volume;
  }, [volume, muted]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    function onTimeUpdate() {
      setProgress(audio.currentTime);
    }

    function onLoadedMetadata() {
      setDuration(audio.duration);
    }

    function onEnded() {
      if (loop) {
        audio.currentTime = 0;
        audio.play();
      } else {
        playNext();
      }
    }

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("ended", onEnded);
    };
  }, [loop]);

  useEffect(() => {
    if (progressRef.current) {
      progressRef.current.value = progress;
    }
  }, [progress]);

  function playNext() {
    if (!playlist.length) return;
    const currentIndex = playlist.findIndex((t) => t.id === track?.id);
    if (currentIndex === -1) return;
    const nextIndex = shuffle
      ? Math.floor(Math.random() * playlist.length)
      : (currentIndex + 1) % playlist.length;
    setTrack(playlist[nextIndex]);
    setPlaying(true);
  }

  function playPrevious() {
    if (!playlist.length) return;
    const currentIndex = playlist.findIndex((t) => t.id === track?.id);
    if (currentIndex === -1) return;
    const prevIndex = shuffle
      ? Math.floor(Math.random() * playlist.length)
      : (currentIndex - 1 + playlist.length) % playlist.length;
    setTrack(playlist[prevIndex]);
    setPlaying(true);
  }

  function toggleLike() {
    if (!track) return;
    
    let newLikedPlaylist;

    
    if (isLiked) {
      // Unlike: Filter out the current track from the global list
      newLikedPlaylist = likedSongs.filter(
        (t) => t.id !== track.id
      );
    } else {
      // Like: Add the current track to the global list
      newLikedPlaylist = [...likedSongs, track];
    }

    
    window.dispatchEvent(
      new CustomEvent("liked-playlist-updated", {
        detail: newLikedPlaylist,
      })
    );
  }

  function navigateToLikedSongs() {
    router.push("/liked");
  }

  function toggleShuffle() {
    setShuffle((prev) => !prev);
  }

  function toggleLoop() {
    setLoop((prev) => !prev);
  }

  function onVolumeChange(e) {
    const val = Number(e.target.value);

    if (val === 0) {
      setMuted(true);
    } else {
      if (muted) {
        setMuted(false); 
      }
    }

    setVolume(val);
  }

  function onVolumeRelease() {
    if (!muted && volume > 0) {
      setPrevVolume(volume);
    }
  }

  function toggleMute() {
    if (muted) {
      setVolume(prevVolume || 1);
      setMuted(false);
    } else {
      setPrevVolume(volume);
      setMuted(true);
      setVolume(0);
    }
  }

  function onSeekChange(e) {
    const newTime = Number(e.target.value);
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = newTime;
      setProgress(newTime);
    }
  }

  function formatTime(seconds) {
    if (!isFinite(seconds)) return "0:00";
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60)
      .toString()
      .padStart(2, "0");
    return `${m}:${s}`;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-black/95 border-t border-white/10 backdrop-blur-md">
      {/* Seekbar */}
      <div className="w-full bg-gray-900">
        <div className="relative w-full">
          <input
            ref={progressRef}
            type="range"
            min="0"
            max={duration || 0}
            step="0.1"
            value={progress}
            onChange={onSeekChange}
            className="absolute top-0 w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #1db954 ${(
                (progress / duration) *
                100
              ).toFixed(2)}%, #535353 0%)`,
            }}
          />
          <div className="absolute top-4 left-0 w-full flex justify-between text-xs text-white px-4">
            <span>{formatTime(progress)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      </div>

      {/* Player Controls */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
        {/* Track Info (Container: min-w is set, but no flex-grow here) */}
        <div className="flex items-center gap-3 min-w-[280px]"> 
          <div className="w-14 h-14 bg-gradient-to-br from-gray-700 to-gray-900 rounded-md flex items-center justify-center overflow-hidden">
            <div className="w-12 h-12 bg-black/60 rounded-sm flex items-center justify-center text-xs text-white/80">
              {track?.title ? track.title.charAt(0).toUpperCase() : "♪"}
            </div>
          </div>
          
          {/* Track Text Info */}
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
        
        {/* Heart Icon Placement  */}
        <div className="flex items-center">
            <button
                aria-label={isLiked ? "Unlike" : "Like"}
                onClick={toggleLike}
                disabled={!track} 
                className={`transition-colors mr-6 ${
                    isLiked
                        ? "text-red-500 hover:text-red-400" 
                        : "text-gray-400 hover:text-white"
                }`}
            >
                <HeartIcon size={20} fill={isLiked ? "currentColor" : "none"} />
            </button>
        </div>


        {/* Controls */}
        <div className="flex-1 flex items-center justify-center gap-5">
          <button
            aria-label="Previous"
            className="text-white/80 hover:text-white"
            onClick={playPrevious}
          >
            <SkipBackIcon size={20} />
          </button>
          <button
            aria-label="Rewind"
            className="text-white/80 hover:text-white"
            onClick={() => {
              const audio = audioRef.current;
              if (audio)
                audio.currentTime = Math.max(0, audio.currentTime - 10);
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
          <button
            aria-label="Next"
            className="text-white/80 hover:text-white"
            onClick={playNext}
          >
            <SkipForwardIcon size={20} />
          </button>
        </div>

        {/* Shuffle, Loop, and Volume */}
        <div className="flex items-center gap-3">
          {/* Navigation to Liked Playlist */}
          <button
            aria-label="Go to Liked Songs Playlist"
            className="text-white/80 hover:text-white"
            onClick={navigateToLikedSongs}
          >
            <PlaylistIcon size={20} /> 
          </button>
        
          <div className="relative">
            {shuffle && (
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1 bg-green-500 w-1 h-1 rounded-full"></div>
            )}
            <button
              aria-label="Shuffle"
              className={`text-white/80 hover:text-white ${
                shuffle ? "text-green-500" : ""
              }`}
              onClick={toggleShuffle}
            >
              <ShuffleIcon size={20} />
            </button>
          </div>
          <div className="relative">
            {loop && (
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1 bg-green-500 w-1 h-1 rounded-full"></div>
            )}
            <button
              aria-label="Loop"
              className={`text-white/80 hover:text-white ${
                loop ? "text-green-500" : ""
              }`}
              onClick={toggleLoop}
            >
              <RepeatIcon size={20} />
            </button>
          </div>
          <button
            aria-label={muted ? "Unmute" : "Mute"}
            className="text-white/80 hover:text-white"
            onClick={toggleMute}
          >
            {muted ? <VolumeXIcon size={20} /> : <VolumeIcon size={20} />}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={muted ? 0 : volume}
            onChange={onVolumeChange}
            onMouseUp={onVolumeRelease}
            onTouchEnd={onVolumeRelease}
            className="w-24"
          />
        </div>
      </div>
      <audio ref={audioRef} />
    </div>
  );
}