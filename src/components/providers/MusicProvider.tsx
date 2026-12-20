"use client";

import {
  useEffect,
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";

type MusicContextValue = {
  isPlaying: boolean;
  startMusic: () => Promise<void>;
  toggleMusic: () => Promise<void>;
};

const MusicContext = createContext<MusicContextValue | null>(null);

export function MusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const startMusic = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  }, []);

  const toggleMusic = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      await startMusic();
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, [startMusic]);

  useEffect(() => {
  const handleVisibilityChange = () => {
    if (document.hidden) {
      audioRef.current?.pause();
    }
  };

  document.addEventListener("visibilitychange", handleVisibilityChange);

  return () => {
    document.removeEventListener(
      "visibilitychange",
      handleVisibilityChange
    );
  };
}, []);

  return (
    <MusicContext.Provider value={{ isPlaying, startMusic, toggleMusic }}>
      <audio
        ref={audioRef}
        src="/music/song.mp3"
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      {children}
    </MusicContext.Provider>
  );
}

export function useWeddingMusic() {
  const context = useContext(MusicContext);
  if (!context) {
    throw new Error("useWeddingMusic must be used within MusicProvider");
  }
  return context;
}
