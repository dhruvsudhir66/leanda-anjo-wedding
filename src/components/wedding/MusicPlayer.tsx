"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Pause, Play } from "lucide-react";
import { useWeddingMusic } from "@/components/providers/MusicProvider";

export function MusicPlayer() {
  const { isPlaying, toggleMusic } = useWeddingMusic();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <div
      className="
        fixed right-4 bottom-6 z-[99999]
        sm:right-7 sm:bottom-7
      "
      style={{
        position: "fixed",
        right: "max(16px, env(safe-area-inset-right))",
        bottom: "max(24px, env(safe-area-inset-bottom))",
        top: "auto",
        left: "auto",
      }}
    >
      <button
        type="button"
        onClick={() => void toggleMusic()}
        aria-label={isPlaying ? "Pause wedding music" : "Play wedding music"}
        aria-pressed={isPlaying}
        className="
          group flex min-h-11 items-center gap-2.5
          border border-[#D7C49E]/70
          bg-[#17231D]/95
          px-4 py-3
          text-[#F4EAD8]
          shadow-[0_5px_24px_rgba(0,0,0,0.3)]
          backdrop-blur-md
          transition-all duration-300
          hover:border-[#E8D6B8]
          hover:bg-[#26382D]
          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-[#D7C49E]
        "
      >
        <span className="flex h-5 w-5 items-center justify-center">
          {isPlaying ? (
            <Pause size={14} strokeWidth={1.7} />
          ) : (
            <Play size={14} strokeWidth={1.7} />
          )}
        </span>

        <span className="text-[9px] font-medium uppercase tracking-[0.19em]">
          {isPlaying ? "Pause music" : "Play music"}
        </span>

        <span
          aria-hidden="true"
          className={`ml-1 flex h-3 items-end gap-[2px] ${
            isPlaying ? "music-bars" : ""
          }`}
        >
          <i />
          <i />
          <i />
        </span>
      </button>
    </div>,
    document.body
  );
}