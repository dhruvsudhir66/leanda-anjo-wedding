"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { wedding } from "@/config/wedding";

export function TheCouple() {
  return (
    <section
      id="couple"
      className="relative isolate overflow-hidden bg-[#202E25] px-6 py-24 text-[#E8DCC8] sm:px-10 sm:py-32 lg:py-36"
    >
      {/* Same background atmosphere as Events */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(183,157,112,0.13),transparent_65%)]"
      />

      {/* Shared decorative wave overlay */}
      <Image
        src="/images/events-wave-right.png"
        alt=""
        aria-hidden="true"
        fill
        sizes="35vw"
        className="pointer-events-none -z-10 object-contain object-right-top opacity-[0.07]"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Section heading */}
        <header className="mx-auto mb-20 max-w-2xl text-center sm:mb-24">
          <p className="text-[9px] font-medium uppercase tracking-[0.38em] text-[#B7A47E]">
            The two of us
          </p>

          <h2 className="mt-6 font-editorial text-[clamp(2.8rem,8vw,5rem)] font-light leading-[1.08] tracking-[-0.045em] text-[#F0E7D8]">
            Meet the couple
          </h2>

          <p className="mt-5 font-script text-[2rem] leading-none text-[#BDA77E] sm:text-[2.3rem]">
            Two hearts, one beautiful story.
          </p>
        </header>

        {/* Couple profiles */}
        <div className="grid gap-24 md:grid-cols-2 md:gap-16 lg:gap-24">
          <PersonGallery
            name={wedding.couple.firstNameTwo}
            role="The bride"
            images={[
              "/images/bride-1.webp",
              "/images/bride-2.webp",
              "/images/bride-3.webp",
            ]}
            description="Daughter of late Varghese Kudiyirikkal and Mrs. Ancy Varghese, and sister to Loyed Varghese. Deeply grateful for the love, values, and treasured memories that my family has given me, and so happy to welcome Aneena into our lives as one of our own."
          />

          <PersonGallery
            name={wedding.couple.firstNameOne}
            role="The groom"
            images={[
              "/images/groom-1.webp",
              "/images/groom-2.webp",
              "/images/groom-3.webp",
            ]}
            description="Son of Mr. Anto P. D. and Mrs. Ruby Anto. A gentle and thoughtful soul who finds joy in life's simplest moments. He cherishes time with family, the warmth of shared laughter, and embraces each new adventure with an open heart."
          />
        </div>

        {/* Closing detail */}
        <div className="mt-24 flex items-center justify-center gap-4 sm:mt-28">
          <span className="h-px w-10 bg-[#B7A47E]/40" />

          <span className="font-script text-3xl text-[#BDA77E]">
            A &amp; L
          </span>

          <span className="h-px w-10 bg-[#B7A47E]/40" />
        </div>
      </div>
    </section>
  );
}

type PersonGalleryProps = {
  name: string;
  role: string;
  images: string[];
  description: string;
};

function PersonGallery({
  name,
  role,
  images,
  description,
}: PersonGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % images.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [images.length]);

  const displayName =
    name.charAt(0).toUpperCase() + name.slice(1);

  return (
    <article className="mx-auto w-full max-w-[420px]">
      {/* Polaroid photograph */}
      <div className="relative mx-auto w-full max-w-[340px]">
        {/* Soft glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-5 bg-[#C1A77A]/[0.055] blur-2xl"
        />

        {/* Polaroid card */}
        <div
          className={`relative z-10 bg-[#F1EBDD] p-3 pb-7 shadow-[0_18px_45px_rgba(0,0,0,0.28),0_2px_5px_rgba(0,0,0,0.12)] transition-transform duration-500 sm:p-3.5 sm:pb-9 ${
            role === "The bride"
              ? "-rotate-[1deg] hover:rotate-0"
              : "rotate-[1deg] hover:rotate-0"
          }`}
        >
          {/* Image carousel */}
          <div className="relative aspect-[4/5] overflow-hidden bg-[#263629] ring-1 ring-inset ring-[#5D503C]/10">
            {images.map((src, index) => {
              const isActive = activeIndex === index;

              return (
                <div
                  key={src}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                    isActive
                      ? "z-10 opacity-100"
                      : "z-0 opacity-0"
                  }`}
                >
                  <Image
                    src={src}
                    alt={`${displayName} - ${role}, photograph ${index + 1}`}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 768px) 85vw, 35vw"
                    className={`object-cover object-center transition-transform duration-[6000ms] ease-out ${
                      isActive ? "scale-[1.055]" : "scale-100"
                    }`}
                  />

                  {/* Gentle photograph toning */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#111A13]/20 via-transparent to-[#111A13]/[0.03]"
                  />
                </div>
              );
            })}
          </div>

          {/* Polaroid caption */}
          <p className="mt-4 text-center font-script text-[2rem] leading-none text-[#72684F] sm:text-[2.2rem]">
            {displayName}
          </p>
        </div>

        {/* Carousel navigation */}
        {images.length > 1 && (
          <div className="mt-7 flex items-center justify-center gap-3">
            {images.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Show photograph ${index + 1} of ${displayName}`}
                aria-pressed={activeIndex === index}
                onClick={() => setActiveIndex(index)}
                className="flex h-6 w-7 items-center justify-center focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#D1B98B]"
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    activeIndex === index
                      ? "h-1.5 w-5 bg-[#D1B98B]"
                      : "h-1 w-1 bg-[#B7A47E]/45"
                  }`}
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Person information */}
      <div className="mx-auto max-w-[370px] px-2 pt-9 text-center sm:pt-10">
        <p className="text-[9px] font-medium uppercase tracking-[0.32em] text-[#B7A47E]">
          {role}
        </p>

        <h3 className="mt-4 font-script text-[3.4rem] font-normal leading-tight text-[#F0E7D8] sm:text-[3.8rem]">
          <span className="font-script-initial">
            {displayName.charAt(0)}
          </span>
          {displayName.slice(1)}
        </h3>

        <p className="mx-auto mt-6 max-w-[340px] font-editorial text-[14px] font-light leading-[1.9] text-[#D0C8B9] sm:text-[15px]">
          {description}
        </p>
      </div>
    </article>
  );
}