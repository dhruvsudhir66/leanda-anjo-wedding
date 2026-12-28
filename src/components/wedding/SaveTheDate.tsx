"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { wedding } from "@/config/wedding";
import { Monogram } from "@/components/wedding/Monogram";
import { useWeddingMusic } from "@/components/providers/MusicProvider";

import { Hero } from "@/components/wedding/Hero";
import { Story } from "@/components/wedding/Story";
import { TheCouple } from "@/components/wedding/TheCouple";
import { Gallery } from "@/components/wedding/Gallery";
import { Events } from "@/components/wedding/Events";
import { FinalInvitation } from "@/components/wedding/FinalInvitation";
import { Footer } from "@/components/wedding/Footer";
import { MusicPlayer } from "@/components/wedding/MusicPlayer";

export function SaveTheDate() {
  const [isInvitationOpen, setIsInvitationOpen] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [isOpenRequested, setIsOpenRequested] = useState(false);

  const { startMusic } = useWeddingMusic();

  useEffect(() => {
    const video = document.createElement("video");

    video.src = wedding.media.heroVideo;
    video.preload = "auto";
    video.muted = true;
    video.playsInline = true;

    const handleReady = () => setIsVideoReady(true);

    video.addEventListener("canplay", handleReady);
    video.load();

    return () => {
      video.removeEventListener("canplay", handleReady);
      video.removeAttribute("src");
      video.load();
    };
  }, []);

  useEffect(() => {
    if (isOpenRequested && isVideoReady) {
      setIsInvitationOpen(true);
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [isOpenRequested, isVideoReady]);

  const openInvitation = () => {
    if (isOpenRequested || isInvitationOpen) return;

    void startMusic();
    setIsOpenRequested(true);
  };

  const displayNames = wedding.couple.displayNames
    .trim()
    .split(/\s+/)
    .map(
      (name) =>
        name.charAt(0).toLocaleUpperCase() + name.slice(1)
    )
    .join(" ");

  const coverStyle = {
    "--cover-image": `url("${wedding.cover.image}")`,
  } as CSSProperties;

  if (isInvitationOpen) {
    return (
      <div className="invitation-reveal">
        <main className="overflow-hidden bg-[#151810]">
          <MusicPlayer />
          <Hero />
          <Story />
          <TheCouple />
          <Gallery />
          <Events />
          <FinalInvitation />
          <Footer />
        </main>
      </div>
    );
  }

  return (
    <main
      style={coverStyle}
      className="
        cover-shell grain relative isolate
        flex min-h-svh w-full flex-col
        overflow-hidden bg-[#171B13]
        text-[#F5EBDD]
      "
    >
      {/* Background photograph */}
      <div
        aria-hidden="true"
        className="
          absolute inset-0 z-0
          bg-(image:--cover-image)
          bg-cover bg-position-[52%_center]
          scale-[1.025]
          sm:bg-center
        "
      />

      {/* Full-screen cinematic olive overlay */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 z-1
          bg-[#10170F]/35
        "
      />

      {/* Main readability gradient */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 z-2
          bg-gradient-to-b
          from-[#10170F]/65
          via-[#10170F]/15
          via-45%
          to-[#10170F]/70
        "
      />

      {/* Focused contrast behind the central typography */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 z-3
          bg-[radial-gradient(ellipse_75%_35%_at_50%_49%,rgba(12,18,11,0.48)_0%,rgba(12,18,11,0.22)_48%,transparent_100%)]
        "
      />

      {/* Top readability shading */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-x-0 top-0 z-4
          h-[30%]
          bg-gradient-to-b
          from-[#10170F]/35
          to-transparent
        "
      />

      {/* Outer frame */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-[8px] z-10
          border border-[#E8D6B8]/50
          sm:inset-[18px]
        "
      />

      {/* Inner frame */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-[13px] z-10
          border border-[#F1E3CD]/20
          sm:inset-[25px]
        "
      />

      {/* Corner detailing */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-[8px] z-10
          sm:inset-[18px]
        "
      >
        <span className="absolute left-[-1px] top-[-1px] h-5 w-5 border-l border-t border-[#E8D6B8] sm:h-9 sm:w-9" />
        <span className="absolute right-[-1px] top-[-1px] h-5 w-5 border-r border-t border-[#E8D6B8] sm:h-9 sm:w-9" />
        <span className="absolute bottom-[-1px] left-[-1px] h-5 w-5 border-b border-l border-[#E8D6B8] sm:h-9 sm:w-9" />
        <span className="absolute bottom-[-1px] right-[-1px] h-5 w-5 border-b border-r border-[#E8D6B8] sm:h-9 sm:w-9" />
      </div>

      {/* Main cover content */}
      <div
        className="
          relative z-20 mx-auto
          flex min-h-svh w-full max-w-5xl flex-1
          flex-col items-center justify-start
          px-7 pb-9 pt-10
          text-center
          sm:px-16 sm:pb-16 sm:pt-14
        "
      >
        {/* Top identity */}
        <header className="flex w-full shrink-0 flex-col items-center">
          <div className="scale-[0.76] sm:scale-100">
            <Monogram />
          </div>

          <div className="mt-2 flex items-center justify-center gap-3 sm:mt-7">
            <span className="h-px w-8 bg-[#E8D6B8]/65 sm:w-12" />

            <svg
              viewBox="0 0 28 18"
              className="h-3.5 w-6 text-[#E8D6B8] sm:h-[15px] sm:w-7"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M14 2 C10 7 7 9 2 9 M14 2 C18 7 21 9 26 9 M14 2 C12 8 12 12 14 16 C16 12 16 8 14 2Z"
                stroke="currentColor"
                strokeWidth="0.9"
              />
              <circle cx="14" cy="9" r="1.2" fill="currentColor" />
            </svg>

            <span className="h-px w-8 bg-[#E8D6B8]/65 sm:w-12" />
          </div>

          <p
            className="
              mt-4 max-w-[270px]
              text-[9px] font-medium uppercase
              leading-[1.9] tracking-[0.17em]
              text-[#FFF4E3]
              drop-shadow-[0_2px_5px_rgba(0,0,0,0.95)]
              sm:mt-6 sm:max-w-none
              sm:text-[10px] sm:tracking-[0.28em]
            "
          >
            Together with their families,
            <br className="sm:hidden" />
            {" "}joyfully invite you to celebrate
          </p>
        </header>

        {/* Main invitation details - moved towards bottom */}
        <section
          className="
            mt-auto flex w-full shrink-0
            flex-col items-center
            pt-8
            sm:pt-14
          "
        >
          <p
            className="
              text-[9px] font-semibold uppercase
              tracking-[0.32em] text-[#F8EBD5]
              drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)]
              sm:text-[11px] sm:tracking-[0.38em]
            "
          >
            The Wedding Of
          </p>

          {/* Couple names */}
          <h1
            className="
              mt-3 w-full text-center font-script
              text-[clamp(3.1rem,10.5vw,5.7rem)]
              leading-[1.12] tracking-normal
              text-[#FFF0D8]
              drop-shadow-[0_3px_5px_rgba(0,0,0,0.95)]
              drop-shadow-[0_5px_18px_rgba(0,0,0,0.65)]
              sm:mt-5
              sm:leading-[1.2]
            "
          >
            {displayNames}
          </h1>

          {/* Decorative divider */}
          <div className="mt-5 flex w-full max-w-[190px] items-center justify-center gap-3 sm:mt-7 sm:max-w-[310px]">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#E8D6B8]/70 to-[#E8D6B8]" />

            <svg
              viewBox="0 0 36 18"
              className="h-3.5 w-7 shrink-0 text-[#E8D6B8] sm:h-4 sm:w-8"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M18 2 C14 7 10 9 4 9 M18 2 C22 7 26 9 32 9 M18 2 C16 8 16 11 18 16 C20 11 20 8 18 2Z"
                stroke="currentColor"
                strokeWidth="0.8"
              />
              <circle cx="18" cy="9" r="1.4" fill="currentColor" />
            </svg>

            <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#E8D6B8]/70 to-[#E8D6B8]" />
          </div>

          {/* Wedding date */}
          <p
            className="
              mt-5 text-[11px] font-semibold uppercase
              tracking-[0.2em] text-[#FFF4E3]
              drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)]
              sm:mt-7 sm:text-base sm:tracking-[0.32em]
            "
          >
            {wedding.date.display}
          </p>

          {/* Occasion tagline */}
          <p
            className="
              mt-2 text-[8px] font-medium uppercase
              tracking-[0.25em] text-[#EEDAB8]
              drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)]
              sm:mt-3 sm:text-[9px]
            "
          >
            A Celebration of Love
          </p>
        </section>

        {/* Bottom action */}
        <div className="mt-7 flex w-full shrink-0 flex-col items-center pt-7 sm:mt-10 sm:pt-10">
          <button
            type="button"
            onClick={openInvitation}
            disabled={isOpenRequested}
            className="
              group relative
              inline-flex min-h-[54px]
              w-full max-w-[310px]
              items-center justify-center gap-5
              border border-[#E8D6B8]/90
              bg-[#10170F]/35
              px-5 py-3
              text-[9px] font-semibold uppercase
              tracking-[0.22em] text-[#FFF4E3]
              shadow-[0_5px_24px_rgba(0,0,0,0.3)]
              backdrop-blur-[2px]
              transition-all duration-500 ease-out
              hover:border-[#F5E5CB]
              hover:bg-[#10170F]/55
              hover:shadow-[0_5px_28px_rgba(0,0,0,0.4)]
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[#E8D6B8]
              disabled:cursor-not-allowed
              disabled:opacity-60
              sm:min-h-[58px]
              sm:max-w-[370px]
              sm:px-9
              sm:text-[10px]
            "
          >
            <span>
              {isOpenRequested && !isVideoReady
                ? "Preparing Invitation"
                : "Open Invitation"}
            </span>

            <span
              aria-hidden="true"
              className="
                text-sm transition-transform
                duration-500 group-hover:translate-x-1
              "
            >
              →
            </span>

            <span
              aria-hidden="true"
              className="
                pointer-events-none absolute inset-[3px]
                border border-[#E8D6B8]/25
              "
            />
          </button>

          {/* Bottom ornament */}
          <div className="mt-5 flex items-center gap-3 text-[#E8D6B8]/85 sm:mt-9">
            <span className="h-px w-6 bg-[#E8D6B8]/55 sm:w-7" />
            <span className="text-[9px]">✧</span>
            <span className="h-px w-6 bg-[#E8D6B8]/55 sm:w-7" />
          </div>
        </div>
      </div>
    </main>
  );
}