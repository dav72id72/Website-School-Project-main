// src/components/ui/layout/AppSidebar.jsx

"use client";

import * as React from "react"
import { ChevronRight } from "lucide-react"
import Link from "next/link" 

import { useUser } from '../../context/UserContext'; 

import { SearchForm } from "@/components/search-form"
import { VersionSwitcher } from "@/components/version-switcher"
// ... (Your other component imports)
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/layout/sidebar"

// ... (Your existing 'data' object) ...
const data = {
  // ... your existing data
  versions: ["1.0.1", "1.1.0-alpha", "2.0.0-beta1"],
  navMain: [
    // ... your existing navMain items
  ],
}

export function AppSidebar({
  ...props
}) {

  const { user, likedSongs } = useUser();

  // Helper function to dispatch the play-track event when a song is clicked in the sidebar
  const handlePlayLikedSong = (track) => {
    if (typeof window !== 'undefined') {
        window.dispatchEvent(
            new CustomEvent("play-track", { detail: track })
        );
    }
  };

  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <VersionSwitcher versions={data.versions} defaultVersion={data.versions[0]} />
        <SearchForm />
      </SidebarHeader>
      <SidebarContent className="gap-0">
        
        {user && (
          <Collapsible 
            title="Liked Songs" 
            // Keep it open by default to mimic the Spotify sidebar structure
            defaultOpen 
            className="group/collapsible"
          >
            <SidebarGroup>
              <SidebarGroupLabel 
                asChild 
                className="group/label text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground text-sm"
              >
                {/* Use a Link to navigate to the dedicated /liked page */}
                <Link href="/liked" className="flex items-center w-full justify-between font-bold">
                    LIKED SONGS
                </Link>
              </SidebarGroupLabel>
              
              <CollapsibleContent>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {likedSongs.length > 0 ? (
                      likedSongs.map((track) => (
                        <SidebarMenuItem key={track.id}>
                          <SidebarMenuButton 
                            onClick={() => handlePlayLikedSong(track)}
                            className="text-white/80 hover:text-white truncate"
                          >
                            {/* Display the song title (e.g., Song A, Song B) */}
                            {track.title}
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))
                    ) : (
                      // Message when the list is empty
                      <SidebarMenuItem>
                         <div className="text-gray-500 text-sm py-1 px-4">
                            (No liked songs)
                         </div>
                      </SidebarMenuItem>
                    )}
                  </SidebarMenu>
                </SidebarGroupContent>
              </CollapsibleContent>
            </SidebarGroup>
          </Collapsible>
        )}

        {/* Your existing navigation groups mapped from data.navMain */}
        {data.navMain.map((item) => (
          <Collapsible
            key={item.title}
            title={item.title}
            defaultOpen
            className="group/collapsible">
            <SidebarGroup>
              {/* ... (Rest of your existing SidebarGroup structure) ... */}
              <SidebarGroupLabel
                asChild
                className="group/label text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground text-sm">
                <CollapsibleTrigger>
                  {item.title}{" "}
                  <ChevronRight
                    className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90" />
                </CollapsibleTrigger>
              </SidebarGroupLabel>
              <CollapsibleContent>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {item.items.map((item) => (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton asChild isActive={item.isActive}>
                          <a href={item.url}>{item.title}</a>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </CollapsibleContent>
            </SidebarGroup>
          </Collapsible>
        ))}
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}