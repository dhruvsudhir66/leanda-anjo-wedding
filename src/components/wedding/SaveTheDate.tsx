"use client";

import { useEffect, type CSSProperties } from "react";
import { useRouter } from "next/navigation";
import { wedding } from "@/config/wedding";
import { Monogram } from "@/components/wedding/Monogram";
import { useWeddingMusic } from "@/components/providers/MusicProvider";

export function SaveTheDate() {
  const router = useRouter();
  const { startMusic } = useWeddingMusic();

  useEffect(() => { router.prefetch("/invitation"); }, [router]);

  const displayNames = wedding.couple.displayNames;
  const firstSpaceIndex = displayNames.indexOf(" ");

  const firstName =
    firstSpaceIndex === -1
      ? displayNames
      : displayNames.slice(0, firstSpaceIndex);

  const remainingNames =
    firstSpaceIndex === -1 ? "" : displayNames.slice(firstSpaceIndex);

  const coverStyle = {
    "--cover-image": `url("${wedding.cover.image}")`,
  } as CSSProperties;

  const openInvitation = () => {
    void startMusic();
    router.push("/invitation");
  };

  return (
    <main
      style={coverStyle}
      className="cover-shell grain relative isolate flex min-h-svh w-full flex-col overflow-hidden bg-[#151810] text-[#F2E8D7]"
    >
      {/* Background photograph */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-(image:--cover-image) bg-cover bg-position-[52%_center] sm:bg-center"
      />

      {/* Cinematic olive overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-1 bg-linear-to-b from-[#10170F]/55 via-[#10170F]/15 to-[#10170F]/55"
      />

      {/* Overall image toning */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-2 bg-[#11170F]/15"
      />

      {/* Text-area contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-3 bg-[linear-gradient(to_bottom,rgba(8,13,9,0.22)_0%,transparent_25%,transparent_54%,rgba(8,13,9,0.18)_70%,rgba(8,13,9,0.48)_100%)]"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-svh w-full max-w-5xl flex-1 flex-col items-center px-5 pb-8 pt-9 text-center sm:px-10 sm:pb-12 sm:pt-12">
        {/* Top section */}
        <header className="flex w-full shrink-0 flex-col items-center">
          <div className="scale-[0.85] sm:scale-100">
            <Monogram />
          </div>

          <p className="mt-7 text-[9px] font-medium uppercase tracking-[0.2em] text-[#E8D8BD] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] sm:mt-9 sm:text-xs sm:tracking-[0.3em]">
            Together with their families, joyfully invite you to celebrate
          </p>
        </header>

        {/* Wedding information */}
        <section className="mt-auto flex w-full shrink-0 flex-col items-center pb-1 pt-12 sm:pb-2 sm:pt-16">
          {/* Wedding title */}
          <p className="mb-2 text-[9px] font-medium uppercase tracking-[0.32em] text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] sm:mb-3 sm:text-xs sm:tracking-[0.4em]">
            The Wedding Of
          </p>

          {/* Couple names */}
          <h1 className="w-full whitespace-nowrap text-center font-script text-[clamp(2.9rem,10vw,4.6rem)] leading-[1.15] text-[#E8D8BD] drop-shadow-[0_3px_12px_rgba(0,0,0,0.95)]">
            <span className="font-script-initial">{firstName.charAt(0).toLocaleUpperCase()}</span>
            {firstName.slice(1)}
            {remainingNames}
          </h1>

          {/* Decorative divider */}
          <div className="mt-6 flex items-center justify-center gap-3 sm:mt-9">
            <span className="h-px w-8 bg-[#E4D4B8]/85 sm:w-10" />
            <span className="text-xs text-[#E8D8BD] sm:text-sm">✧</span>
            <span className="h-px w-8 bg-[#E4D4B8]/85 sm:w-10" />
          </div>

          {/* Date */}
          <p className="mt-5 text-[13px] font-medium uppercase tracking-[0.18em] text-[#F4EBDD] drop-shadow-[0_2px_9px_rgba(0,0,0,0.95)] sm:mt-7 sm:text-xl sm:tracking-[0.25em]">
            {wedding.date.display}
          </p>


          {/* Invitation button */}
          <button
            type="button"
            onClick={openInvitation}
            className="mt-7 flex min-h-[50px] w-full max-w-[210px] items-center justify-center gap-4 border border-[#E8D8BD]/75 bg-[#171C14]/45 px-6 text-[8px] font-semibold uppercase tracking-[0.24em] text-[#F4EBDD] shadow-[0_4px_18px_rgba(0,0,0,0.2)] backdrop-blur-[3px] transition-all duration-300 hover:border-[#E8D8BD] hover:bg-[#E8D8BD]/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8D8BD] sm:mt-11 sm:min-h-[62px] sm:max-w-[250px] sm:text-[9px]"
          >
            Open Invitation
            <span aria-hidden="true">↗</span>
          </button>
        </section>
      </div>
    </main>
  );
}
