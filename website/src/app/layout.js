"use client"; // Add this directive to make the file a Client Component
import Player from "@/components/Player";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/ui/layout/Header";
import "./globals.css";
import Sidebar from "@/components/ui/layout/sidebar"; // Corrected import path
import { UserProvider, useUser } from "@/context/UserContext";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  return (
    <UserProvider>
      <html lang="en">
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          <AppContent>{children}</AppContent>
        </body>
      </html>
    </UserProvider>
  );
}

function AppContent({ children }) {
  const { user } = useUser();

  const playlists = [
    { id: 1, name: "Chill Vibes" },
    { id: 2, name: "Workout Mix" },
    { id: 3, name: "Top Hits" },
  ];

  const likedSongs = [
    { id: 1, title: "Song A" },
    { id: 2, title: "Song B" },
    { id: 3, title: "Song C" },
  ];

  return (
    <div>
      <Header user={user} />
      <div className="flex">
        {user && <Sidebar playlists={playlists} likedSongs={likedSongs} />}
        <main
          className={`flex-1 ${user ? "ml-64" : ""} bg-black text-white`}
        >
          {children}
          <Player />
        </main>
      </div>
    </div>
  );
}
