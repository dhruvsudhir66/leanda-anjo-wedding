"use client";

import { Pause, Play } from "lucide-react";
import { useWeddingMusic } from "@/components/providers/MusicProvider";

export function MusicPlayer() {
  const { isPlaying, toggleMusic } = useWeddingMusic();

  return (
    <div className="fixed right-3 top-3 z-[80] sm:right-6 sm:top-6">
      <button
        type="button"
        onClick={() => void toggleMusic()}
        aria-label={isPlaying ? "Pause wedding music" : "Play wedding music"}
        aria-pressed={isPlaying}
        className="group flex min-h-10 items-center gap-2 border border-[#d7c49e]/65 bg-[#17231d]/85 px-3 py-2 text-[#f4ead8] shadow-lg backdrop-blur-md transition-colors duration-300 hover:bg-[#26382d]"
      >
        <span className="flex h-5 w-5 items-center justify-center">
          {isPlaying ? <Pause size={13} strokeWidth={1.7} /> : <Play size={13} strokeWidth={1.7} />}
        </span>
        <span className="text-[9px] uppercase tracking-[0.19em]">
          {isPlaying ? "Pause music" : "Play music"}
        </span>
        <span aria-hidden="true" className={`ml-1 flex h-3 items-end gap-[2px] ${isPlaying ? "music-bars" : ""}`}>
          <i /><i /><i />
        </span>
      </button>
    </div>
  );
}
