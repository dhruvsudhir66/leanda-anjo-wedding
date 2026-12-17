
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { wedding } from "@/config/wedding";

export function Gallery() {
  const images = wedding.images.gallery;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = () => setActiveIndex(null);

  const showNext = () => {
    if (activeIndex !== null) {
      setActiveIndex((activeIndex + 1) % images.length);
    }
  };

  const showPrevious = () => {
    if (activeIndex !== null) {
      setActiveIndex(
        (activeIndex - 1 + images.length) % images.length
      );
    }
  };

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") showNext();
      if (event.key === "ArrowLeft") showPrevious();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex, images.length]);

  // Masonry-style editorial arrangement.
  // Images use their natural aspect ratio within each column.
  const layouts = [
    "md:mt-0",
    "md:mt-16",
    "md:mt-7",
    "md:-mt-7",
    "md:mt-12",
    "md:mt-0",
    "md:mt-20",
    "md:mt-5",
    "md:-mt-5",
  ];

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#F1EBDD] px-5 py-14 text-[#263629] sm:px-8 sm:py-20"
    >
      {/* Subtle background detail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-[#D8D0BB]/20 blur-[100px]"
      />

      <div className="relative mx-auto max-w-7xl">

        {/* Editorial heading */}
        <div className="mb-8 text-center sm:mb-12">
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-9 bg-[#A18D68]/70" />
            <span className="text-[9px] font-medium uppercase tracking-[0.38em] text-[#8C7958]">
              Moments to keep
            </span>
            <span className="h-px w-9 bg-[#A18D68]/70" />
          </div>

          <h2 className="font-editorial text-[clamp(2.5rem,8.5vw,4.8rem)] font-light leading-none tracking-[-0.04em] text-[#263629]">
            A glimpse of our story
          </h2>

          <p className="mt-3 font-script text-3xl text-[#8B795B] sm:text-4xl">
            Little moments, forever memories.
          </p>
        </div>

        {/* Photo count */}
        <div className="mb-4 flex items-center justify-between border-b border-[#263629]/15 pb-4">
          <span className="text-[9px] uppercase tracking-[0.25em] text-[#687465]">
            Our photographs
          </span>

          <span className="font-editorial text-xs tracking-widest text-[#8B795B]">
            {String(images.length).padStart(2, "0")} MOMENTS
          </span>
        </div>

        {/* Editorial masonry gallery */}
        <div className="columns-2 gap-2.5 space-y-2.5 sm:gap-4 sm:space-y-4 md:columns-3">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Open photograph ${index + 1}`}
              className={`
                group relative mb-2.5 block w-full break-inside-avoid
                overflow-hidden bg-[#E1D8C5]
                text-left sm:mb-5
                ${layouts[index % layouts.length]}
              `}
            >
              <div className="relative w-full">
                <Image
                  src={src}
                  alt={`Wedding memory ${index + 1}`}
                  width={900}
                  height={1200}
                  sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 380px"
                  className="
                    block h-auto w-full
                    transition-transform duration-700 ease-out
                    group-hover:scale-[1.035]
                  "
                />
              </div>

              {/* Subtle image treatment */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#142017]/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              {/* Photograph number */}
              <span className="
                absolute bottom-3 left-3
                font-editorial text-[10px] tracking-[0.2em]
                text-white opacity-0
                transition-opacity duration-500
                group-hover:opacity-100
              ">
                {String(index + 1).padStart(2, "0")}
              </span>

              {/* Expand indicator */}
              <span className="
                absolute bottom-3 right-3
                flex h-8 w-8 items-center justify-center
                border border-white/60
                text-sm text-white
                opacity-0 transition-opacity duration-500
                group-hover:opacity-100
              ">
                ↗
              </span>
            </button>
          ))}
        </div>

        {/* Bottom ornament */}
        <div className="mt-10 flex items-center justify-center gap-4 sm:mt-16">
          <span className="h-px w-12 bg-[#A18D68]/50" />
          <span className="font-script text-3xl text-[#8B795B]">
            A &amp; L
          </span>
          <span className="h-px w-12 bg-[#A18D68]/50" />
        </div>
      </div>

      {/* Full-screen lightbox */}
      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#101710]/95 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Wedding photo gallery"
          onClick={closeLightbox}
        >
          {/* Close */}
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close gallery"
            className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center border border-[#E8DCC8]/30 text-2xl text-[#E8DCC8] transition-colors hover:bg-[#E8DCC8]/10"
          >
            ×
          </button>

          {/* Previous */}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showPrevious();
            }}
            aria-label="Previous photograph"
            className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#E8DCC8]/30 text-2xl text-[#E8DCC8] transition-colors hover:bg-[#E8DCC8]/10 sm:left-8"
          >
            ‹
          </button>

          {/* Selected photograph */}
          <div
            className="relative h-[78vh] w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              key={images[activeIndex]}
              src={images[activeIndex]}
              alt={`Wedding memory ${activeIndex + 1}`}
              fill
              sizes="95vw"
              className="object-contain"
              priority
            />
          </div>

          {/* Next */}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            aria-label="Next photograph"
            className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#E8DCC8]/30 text-2xl text-[#E8DCC8] transition-colors hover:bg-[#E8DCC8]/10 sm:right-8"
          >
            ›
          </button>

          {/* Counter */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 font-editorial text-xs tracking-[0.3em] text-[#E8DCC8]">
            {String(activeIndex + 1).padStart(2, "0")}
            <span className="mx-3 text-[#B7A47E]/50">/</span>
            {String(images.length).padStart(2, "0")}
          </div>
        </div>
      )}
    </section>
  );
}
