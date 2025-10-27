"use client";
import React, { useEffect, useState } from "react";
import NextLink from "next/link";
import { Play } from "lucide-react";
import PremiumCardsSection from "./Cards/PremiumCardsSection";

export default function Premium() {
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
          window.dispatchEvent(
            new CustomEvent("set-playlist", { detail: songsData })
          );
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
    <div className="font-sans bg-black text-white  ">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-green-500   via-black to-black text-white pt-20 pb-16 ">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            {/* Text Content */}
            <div className="flex-1 text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight mt-10">
                Listen without limits.
                <br />
                Try 2 months of
                <br />
                Premium Individual for <span>₱169</span>.
              </h1>

              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto lg:mx-0">
                Only ₱169/month after. Cancel anytime.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
                <button className="bg-green-500 hover:bg-green-400 text-black font-bold px-8 py-4 rounded-full transition duration-300 transform hover:scale-105 min-w-[160px]">
                  Get Premium
                </button>
                <button className="border-2 border-white hover:bg-white hover:text-black font-bold px-8 py-4 rounded-full transition duration-300 min-w-[160px]">
                  View all plans
                </button>
              </div>

              <p className="text-lg text-white max-w-2xl mx-auto lg:mx-0">
                Try 2 months of Premium Individual for only ₱169. Enjoy millions
                of songs, curated playlists, and exclusive podcasts — anytime,
                ad-free.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Plans Comparison Section */}
      <section className="p-8 bg-black text-white">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Choose Your Plan
            </h1>
            <p className="text-base md:text-lg text-gray-400">
              See what each plan offers and choose what's right for you
            </p>
          </div>

          {/* Comparison Table */}
          <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-xl">
            {/* Desktop Header */}
            <div className="hidden sm:grid grid-cols-3 border-b border-gray-700">
              <div className="p-6 font-semibold text-lg">Features</div>
              <div className="p-6 text-center bg-gray-800 font-semibold text-lg">
                Free Plan
              </div>
              <div className="p-6 text-center bg-green-600 font-semibold text-lg">
                Premium Plan
              </div>
            </div>

            {/* Features */}
            <div className="divide-y divide-gray-700">
              {[
                "Ad-free music listening",
                "Download to listen offline",
                "Play songs in any order",
                "High audio quality",
                "Listen with friends in real time",
                "Organize listening queue",
                "K-Pop listening parties",
              ].map((feature, index) => (
                <div
                  key={index}
                  className="hover:bg-gray-800 transition duration-300 cursor-pointer group"
                >
                  {/* Desktop View */}
                  <div className="hidden sm:grid grid-cols-3">
                    <div className="p-6 group-hover:text-green-400 transition duration-300">
                      {feature}
                    </div>
                    <div className="p-6 text-center bg-gray-800 text-2xl text-gray-500 group-hover:bg-gray-700 transition duration-300">
                      -
                    </div>
                    <div className="p-6 text-center bg-green-500/20 text-2xl text-green-400 group-hover:bg-green-500/30 transition duration-300">
                      ✓
                    </div>
                  </div>

                  {/* Mobile View */}
                  <div className="sm:hidden p-4 flex flex-col gap-2">
                    <h3 className="text-lg font-semibold text-center text-white">
                      {feature}
                    </h3>
                    <div className="flex justify-between bg-gray-800 p-3 rounded-lg">
                      <span className="text-gray-400 text-sm">Free Plan</span>
                      <span className="text-2xl text-gray-500">-</span>
                    </div>
                    <div className="flex justify-between bg-green-500/20 p-3 rounded-lg">
                      <span className="text-gray-400 text-sm">
                        Premium Plan
                      </span>
                      <span className="text-2xl text-green-400">✓</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-gray-700">
              <div className="p-6"></div>
              <div className="p-6 text-center bg-gray-800 hover:bg-gray-700 transition duration-300">
                <button className="bg-gray-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-gray-500 hover:scale-105 transition duration-300 transform w-full sm:w-auto">
                  Stay Free
                </button>
              </div>
              <div className="p-6 text-center bg-green-500/20 hover:bg-green-500/30 transition duration-300">
                <button className="bg-green-500 text-black px-8 py-3 rounded-full font-semibold hover:bg-green-400 hover:scale-105 transition duration-300 transform w-full sm:w-auto">
                  Get Premium
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* plans Section */}
      <section className="relative via-black to-black text-white pt-20 pb-14  ">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center gap-6 text-center">
            <div className="flex-1">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                Affordable plans for any situation
              </h1>

              <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                Choose a Premium plan and listen to ad-free music without limits
                on your phone, speaker, and other devices. Pay in various ways.
                Cancel anytime.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="text-white">
        {/* Hero Section or other components */}
        <PremiumCardsSection />
      </section>
    </div>
  );
}
