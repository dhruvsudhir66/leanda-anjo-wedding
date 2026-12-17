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

      {/* Soft cinematic shading.
          Keeps the image visible instead of heavily darkening it. */}
      <div
        aria-hidden="true"
        className="
          absolute inset-0 z-1
          bg-linear-to-b
          from-[#172016]/55
          via-[#1B2116]/5
          via-45%
          to-[#151A12]/60
        "
      />

      {/* Warm olive colour wash */}
      <div
        aria-hidden="true"
        className="
          absolute inset-0 z-2
          bg-[#77734C]/10
          mix-blend-soft-light
        "
      />

      {/* Gentle central champagne glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 z-3
          bg-[radial-gradient(ellipse_at_50%_48%,rgba(221,190,139,0.17)_0%,rgba(221,190,139,0.07)_34%,transparent_70%)]
        "
      />

      {/* Bottom readability gradient */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 z-4
          bg-[linear-gradient(to_bottom,rgba(12,17,11,0.12)_0%,transparent_22%,transparent_54%,rgba(12,17,11,0.18)_72%,rgba(12,17,11,0.48)_100%)]
        "
      />

      {/* Outer frame */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-[10px] z-10
          border border-[#E8D6B8]/55
          sm:inset-[18px]
        "
      />

      {/* Inner frame */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-[15px] z-10
          border border-[#F1E3CD]/25
          sm:inset-[25px]
        "
      />

      {/* Corner detailing */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-[10px] z-10
          sm:inset-[18px]
        "
      >
        <span className="absolute left-[-1px] top-[-1px] h-7 w-7 border-l border-t border-[#E8D6B8] sm:h-9 sm:w-9" />
        <span className="absolute right-[-1px] top-[-1px] h-7 w-7 border-r border-t border-[#E8D6B8] sm:h-9 sm:w-9" />
        <span className="absolute bottom-[-1px] left-[-1px] h-7 w-7 border-b border-l border-[#E8D6B8] sm:h-9 sm:w-9" />
        <span className="absolute bottom-[-1px] right-[-1px] h-7 w-7 border-b border-r border-[#E8D6B8] sm:h-9 sm:w-9" />
      </div>

      {/* Main cover content */}
      <div
        className="
          relative z-20 mx-auto
          flex min-h-svh w-full max-w-5xl flex-1
          flex-col items-center
          px-8 pb-12 pt-12
          text-center
          sm:px-16 sm:pb-16 sm:pt-14
        "
      >
        {/* Top identity */}
        <header className="flex w-full shrink-0 flex-col items-center">
          <div className="scale-[0.86] sm:scale-100">
            <Monogram />
          </div>

          {/* Refined ornament */}
          <div className="mt-5 flex items-center justify-center gap-3 sm:mt-7">
            <span className="h-px w-9 bg-[#E8D6B8]/70 sm:w-12" />

            <svg
              viewBox="0 0 28 18"
              className="h-[15px] w-7 text-[#E8D6B8]"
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

            <span className="h-px w-9 bg-[#E8D6B8]/70 sm:w-12" />
          </div>

          <p
            className="
              mt-5 max-w-[280px]
              text-[9px] font-medium uppercase
              leading-[2] tracking-[0.19em]
              text-[#F6EBDD]
              drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]
              sm:mt-6 sm:max-w-none
              sm:text-[10px] sm:tracking-[0.28em]
            "
          >
            Together with their families,
            <br className="sm:hidden" /> joyfully invite you to celebrate
          </p>
        </header>

        {/* Names and invitation details */}
        <section
          className="
            mt-auto flex w-full shrink-0
            flex-col items-center
            pb-1 pt-12 sm:pb-2 sm:pt-16
          "
        >
          <p
            className="
              mb-3 text-[9px] font-medium uppercase
              tracking-[0.38em] text-[#F2E4D0]
              drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]
              sm:mb-5 sm:text-[11px]
            "
          >
            The Wedding Of
          </p>

          {/* Couple names */}
          <h1
            className="
              w-full text-center font-script
              text-[clamp(3.2rem,11vw,5.7rem)]
              leading-[1.2] tracking-normal
              text-[#F5E5CB]
              drop-shadow-[0_3px_16px_rgba(0,0,0,0.85)]
            "
          >
            {displayNames}
          </h1>

          {/* Decorative divider */}
          <div className="mt-5 flex w-full max-w-[250px] items-center justify-center gap-3 sm:mt-7 sm:max-w-[310px]">
            <span className="h-px flex-1 bg-linear-to-r from-transparent via-[#E8D6B8]/60 to-[#E8D6B8]" />

            <svg
              viewBox="0 0 36 18"
              className="h-4 w-8 shrink-0 text-[#E8D6B8]"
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

            <span className="h-px flex-1 bg-linear-to-l from-transparent via-[#E8D6B8]/60 to-[#E8D6B8]" />
          </div>

          {/* Wedding date */}
          <p
            className="
              mt-5 text-[11px] font-medium uppercase
              tracking-[0.24em] text-[#F5EBDD]
              drop-shadow-[0_2px_9px_rgba(0,0,0,0.9)]
              sm:mt-7 sm:text-base sm:tracking-[0.32em]
            "
          >
            {wedding.date.display}
          </p>

          <p
            className="
              mt-2 text-[8px] uppercase
              tracking-[0.3em] text-[#E8D6B8]
              drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]
              sm:mt-3 sm:text-[9px]
            "
          >
            A Celebration of Love
          </p>

          {/* Open invitation button */}
          <button
            type="button"
            onClick={openInvitation}
            disabled={isOpenRequested}
            className="
              group relative mt-8
              inline-flex min-h-[52px]
              min-w-[220px] items-center
              justify-center gap-5
              border border-[#E8D6B8]/85
              bg-[#25291D]/55
              px-7 py-3
              whitespace-nowrap
              text-[9px] font-medium uppercase
              tracking-[0.22em] text-[#F6EBDD]
              shadow-[0_5px_24px_rgba(0,0,0,0.22)]
              backdrop-blur-sm
              transition-all duration-500 ease-out
              hover:border-[#F5E5CB]
              hover:bg-[#E8D6B8]/15
              hover:shadow-[0_5px_28px_rgba(0,0,0,0.3)]
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[#E8D6B8]
              disabled:cursor-not-allowed
              disabled:opacity-60
              sm:mt-10 sm:min-h-[58px]
              sm:min-w-[245px] sm:px-9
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

            {/* Inner border */}
            <span
              aria-hidden="true"
              className="
                pointer-events-none absolute inset-[3px]
                border border-[#E8D6B8]/20
              "
            />
          </button>

          {/* Bottom ornament */}
          <div className="mt-7 flex items-center gap-3 text-[#E8D6B8]/80 sm:mt-9">
            <span className="h-px w-7 bg-[#E8D6B8]/45" />
            <span className="text-[9px]">✧</span>
            <span className="h-px w-7 bg-[#E8D6B8]/45" />
          </div>
        </section>
      </div>
    </main>
  );
}