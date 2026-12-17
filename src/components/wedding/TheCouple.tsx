"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { wedding } from "@/config/wedding";

export function TheCouple() {
  return (
    <section
      id="couple"
      className="relative isolate overflow-hidden bg-[#19231B] px-5 py-14 text-[#E8DCC8] sm:px-8 sm:py-20"
    >
      {/* Background atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at 50% 42%, rgba(111, 125, 91, 0.16), transparent 65%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Section heading */}
        <div className="mb-9 text-center sm:mb-14">
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-9 bg-[#B7A47E]/70" />
            <span className="text-[9px] font-medium uppercase tracking-[0.38em] text-[#B7A47E]">
              The two of us
            </span>
            <span className="h-px w-9 bg-[#B7A47E]/70" />
          </div>

          <h2 className="font-editorial text-[clamp(2.7rem,9vw,5rem)] font-light leading-none tracking-[-0.04em]">
            Meet the couple
          </h2>

          <p className="mt-3 font-script text-3xl text-[#B7A47E] sm:text-4xl">
            Two hearts, one beautiful story.
          </p>
        </div>

        {/* Couple galleries */}
        <div className="grid gap-12 md:grid-cols-2 md:gap-10 lg:gap-16">
          {/* Bride */}
          <PersonGallery
            name={wedding.couple.firstNameTwo}
            role="The bride"
            images={[
              "/images/bride-1.webp",
              "/images/bride-2.webp",
              "/images/bride-3.webp",
            ]}
            description="Daughter of Late Varghese Kudiyirikkal and Mrs. Ancy Varghese, sister to Loyed Varghese, and blessed to have Aneena as part of our family.
             Forever grateful for the love, values and cherished memories that make my family my greatest blessing."
          />

          {/* Groom */}
          <PersonGallery
            name={wedding.couple.firstNameOne}
            role="The groom"
            images={[
              "/images/groom-1.webp",
              "/images/groom-2.webp",
              "/images/groom-3.webp",
            ]}
            description="His story brought him to an unexpected meeting, where conversations became memories and two separate paths began moving towards a shared future."
          />
        </div>

        {/* Closing detail */}
        <div className="mt-12 flex items-center justify-center gap-4 sm:mt-16">
          <span className="h-px w-12 bg-[#B7A47E]/40" />
          <span className="font-script text-3xl text-[#B7A47E]">A &amp; L</span>
          <span className="h-px w-12 bg-[#B7A47E]/40" />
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

  // Automatically advance the photographs
  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % images.length);
    }, 4500);

    return () => window.clearInterval(interval);
  }, [images.length]);

  return (
    <article className="mx-auto w-full max-w-[440px]">
      {/* Framed photograph */}
      <div className="relative mx-auto w-full max-w-[390px]">
        {/* Champagne photograph mount */}
        <div
          className="
          relative
          bg-[#E7DDC9]
          p-[7px]
          shadow-[0_24px_65px_rgba(0,0,0,0.35)]
          sm:p-[9px]
        "
        >
          {/* Image carousel */}
          <div className="relative aspect-[4/5] overflow-hidden bg-[#263629]">
            {images.map((src, index) => (
              <div
                key={src}
                className={`
                  absolute inset-0
                  transition-opacity duration-1000 ease-in-out
                  motion-reduce:transition-none
                  ${
                    activeIndex === index ? "z-10 opacity-100" : "z-0 opacity-0"
                  }
                `}
              >
                <Image
                  src={src}
                  alt={`${name} - ${role}, photograph ${index + 1}`}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 768px) 85vw, 35vw"
                  className={`
                    object-cover object-center
                    transition-transform duration-[5000ms] ease-out
                    motion-reduce:transition-none
                    ${activeIndex === index ? "scale-[1.055]" : "scale-100"}
                  `}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#111A13]/35 via-transparent to-transparent" />
              </div>
            ))}

            {/* Image counter */}
            <div
              className="
              absolute bottom-5 right-5 z-30
              flex items-center gap-2
              bg-[#19231B]/70
              px-3 py-2
              backdrop-blur-sm
            "
            >
              <span className="font-editorial text-[11px] tracking-[0.2em] text-[#F1EBDD]">
                0{activeIndex + 1}
              </span>

              <span className="h-3 w-px bg-[#B7A47E]/50" />

              <span className="font-editorial text-[10px] tracking-[0.2em] text-[#E8DCC8]/65">
                0{images.length}
              </span>
            </div>
          </div>
        </div>

        {/* Minimal numbered navigation */}
        <div className="mt-4 flex items-center justify-center gap-6">
          {images.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Show photograph ${index + 1} of ${name}`}
              aria-pressed={activeIndex === index}
              onClick={() => setActiveIndex(index)}
              className={`
                font-editorial text-[10px] tracking-[0.2em]
                transition-colors duration-300
                ${
                  activeIndex === index
                    ? "text-[#D1B98B]"
                    : "text-[#B7A47E]/40 hover:text-[#B7A47E]"
                }
              `}
            ><span className={`block h-1.5 w-1.5 rounded-full ${activeIndex === index ? "bg-[#D1B98B]" : "bg-[#B7A47E]/40"}`} /></button>
          ))}
        </div>
      </div>

      {/* Person details */}
      <div className="px-2 pt-6 text-center sm:pt-8">
        <span className="text-[9px] font-medium uppercase tracking-[0.34em] text-[#B7A47E]">
          {role}
        </span>

        <h3
          className="
  mt-3
  font-script
  text-5xl
  font-normal
  leading-tight
  text-[#E8DCC8]
  sm:text-5xl
"
        >
          <span className="font-script-initial">
            {name.charAt(0).toUpperCase()}
          </span>
          {name.slice(1)}
        </h3>

        <div className="mx-auto my-4 flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-[#B7A47E]/50" />
          <span className="h-1 w-1 rotate-45 bg-[#B7A47E]" />
          <span className="h-px w-8 bg-[#B7A47E]/50" />
        </div>

        <p className="mx-auto max-w-sm font-editorial text-[15px] font-light leading-[1.75] text-[#D0C8B9]">
          {description}
        </p>
      </div>
    </article>
  );
}
