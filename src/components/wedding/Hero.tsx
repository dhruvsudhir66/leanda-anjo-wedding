"use client";

import { useEffect, useRef, useState } from "react";
import { wedding } from "@/config/wedding";

type CountdownTime = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

export function Hero() {
  const displayNames = wedding.couple.displayNames;
  const monogram = wedding.couple.monogram;

  const firstSpaceIndex = displayNames.indexOf(" ");

  const firstName =
    firstSpaceIndex === -1
      ? displayNames
      : displayNames.slice(0, firstSpaceIndex);

  const remainingNames =
    firstSpaceIndex === -1
      ? ""
      : displayNames.slice(firstSpaceIndex);

  const videoRef = useRef<HTMLVideoElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const isHeroVisible = useRef(false);

  const [countdown, setCountdown] =
    useState<CountdownTime | null>(null);

  // Countdown
  useEffect(() => {
    const targetDate = new Date(wedding.date.iso).getTime();

    const updateCountdown = () => {
      const difference = Math.max(0, targetDate - Date.now());
      const totalSeconds = Math.floor(difference / 1000);

      setCountdown({
        days: Math.floor(totalSeconds / 86400),
        hours: Math.floor((totalSeconds % 86400) / 3600),
        minutes: Math.floor((totalSeconds % 3600) / 60),
        seconds: totalSeconds % 60,
      });
    };

    updateCountdown();

    const interval = window.setInterval(updateCountdown, 1000);

    return () => window.clearInterval(interval);
  }, []);

  // Reliable background video playback
  useEffect(() => {
    const video = videoRef.current;
    const hero = heroRef.current;

    if (!video || !hero) return;

    let isDisposed = false;

    const attemptPlayback = () => {
      if (isDisposed) return;

      if (
        document.hidden ||
        !isHeroVisible.current
      ) {
        video.pause();
        return;
      }

      if (!video.paused && !video.ended) return;

      const playPromise = video.play();

      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Playback may be temporarily blocked or unavailable.
          // Retry when the browser reports that the video is ready.
        });
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        video.pause();
      } else {
        attemptPlayback();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isHeroVisible.current = entry.isIntersecting;

        if (entry.isIntersecting) {
          attemptPlayback();
        } else {
          video.pause();
        }
      },
      {
        threshold: 0.1,
      }
    );

    observer.observe(hero);

    video.addEventListener("loadeddata", attemptPlayback);
    video.addEventListener("canplay", attemptPlayback);

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    window.addEventListener("online", attemptPlayback);

    return () => {
      isDisposed = true;

      observer.disconnect();

      video.removeEventListener("loadeddata", attemptPlayback);
      video.removeEventListener("canplay", attemptPlayback);

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );

      window.removeEventListener("online", attemptPlayback);

      video.pause();
    };
  }, []);

  const countdownUnits = [
    { label: "Days", value: countdown?.days },
    { label: "Hours", value: countdown?.hours },
    { label: "Minutes", value: countdown?.minutes },
    { label: "Seconds", value: countdown?.seconds },
  ];

  return (
    <section
      ref={heroRef}
      className="
        relative flex min-h-svh w-full
        items-end justify-center overflow-hidden
        bg-[#151810] px-5 pb-[14svh]
        text-center text-[#F2E8D7]
        sm:pb-[12svh]
      "
    >
      {/* Background video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        disablePictureInPicture
        className="
          pointer-events-none absolute inset-0
          h-full w-full object-cover
          [backface-visibility:hidden]
          [transform:translateZ(0)]
        "
        style={{
          backgroundColor: "#151810",
          objectPosition: "55% 40%",
          filter: "brightness(0.96) contrast(1.06) saturate(0.92)",
        }}
      >
        <source
          src={wedding.media.heroVideo}
          type="video/mp4"
        />
      </video>

      {/* Base cinematic olive tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#172016]/20"
      />

      {/* Cinematic lighting */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          bg-linear-to-b
          from-[#10150F]/40
          via-transparent
          to-[#10150F]/55
        "
      />

      {/* Soft edge vignette */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(8,13,9,0.42)_100%)]
        "
      />

      {/* Subtle lower contrast */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          bg-linear-to-b
          from-transparent via-transparent to-[#10150F]/15
        "
      />

      {/* Top-centered monogram */}
      <div
        aria-label={`${displayNames} monogram`}
        className="
          absolute left-1/2 top-[8svh] z-10
          flex -translate-x-1/2
          items-center justify-center
          font-script text-5xl leading-none
          text-[#E8D8BD]
          drop-shadow-[0_3px_12px_rgba(0,0,0,0.85)]
          sm:top-[7svh] sm:text-6xl
        "
      >
        {monogram}
      </div>

      {/* Couple details */}
      <div
        className="
          relative z-10 mx-auto flex w-full
          max-w-5xl flex-col items-center
        "
      >
        {/* Couple names */}
        <h1
          className="
            w-full font-script
            text-[clamp(2.7rem,9vw,5.8rem)]
            leading-[1.15] text-[#E8D8BD]
            drop-shadow-[0_3px_14px_rgba(0,0,0,0.85)]
          "
        >
          <span className="font-script-initial">
            {firstName.charAt(0).toLocaleUpperCase()}
          </span>
          {firstName.slice(1)}
          {remainingNames}
        </h1>

        {/* Wedding date */}
        <p
          className="
            mt-5 text-[10px] font-medium uppercase
            tracking-[0.22em] text-[#F4EBDD]
            drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]
            sm:mt-7 sm:text-sm sm:tracking-[0.35em]
          "
        >
          {wedding.date.display}
        </p>

        {/* Live countdown */}
        <div
          className="
            mt-6 flex w-full max-w-[310px]
            items-center justify-center gap-3
            sm:mt-8 sm:max-w-[430px] sm:gap-7
          "
          aria-label="Wedding countdown"
          aria-live="off"
        >
          {countdownUnits.map((unit) => (
            <div
              key={unit.label}
              className="flex flex-1 flex-col items-center"
            >
              <span
                className="
                  font-serif
                  text-[clamp(1.35rem,5.5vw,2.3rem)]
                  font-light leading-none
                  tabular-nums tracking-wide
                  text-[#F0DFC1]
                  drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]
                "
              >
                {countdown
                  ? String(unit.value).padStart(2, "0")
                  : "--"}
              </span>

              <span
                className="
                  mt-2 text-[8px] font-medium uppercase
                  tracking-[0.18em] text-[#F2E8D7]/90
                  drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]
                  sm:text-[9px] sm:tracking-[0.25em]
                "
              >
                {unit.label}
              </span>
            </div>
          ))}
        </div>

        {/* Wedding day message */}
        {countdown &&
          countdown.days === 0 &&
          countdown.hours === 0 &&
          countdown.minutes === 0 &&
          countdown.seconds === 0 && (
            <p className="mt-4 font-script text-2xl text-[#E8D8BD]">
              The day has arrived
            </p>
          )}
      </div>
    </section>
  );
}