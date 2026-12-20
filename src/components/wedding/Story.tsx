import Image from "next/image";
import { wedding } from "@/config/wedding";

export function Story() {
  return (
    <section
      id="story"
      className="
        paper-section relative overflow-hidden
        px-6 py-20
        text-[#29372d]
        sm:px-10 sm:py-28
        lg:py-32
      "
    >
      {/* Subtle paper texture */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          paper-grain opacity-30
        "
      />

      <div className="relative mx-auto max-w-6xl">

        {/* Section heading */}
        <header className="mx-auto mb-16 max-w-2xl text-center sm:mb-20">
          <p className="section-kicker">
            A little about us
          </p>

          <h2
            className="
              mt-5 font-editorial font-light
              text-[clamp(2.8rem,8vw,5.2rem)]
              leading-[1.05]
              tracking-[-0.045em]
            "
          >
            {wedding.story.title}
          </h2>

          <p
            className="
              mt-5 font-script
              text-[2rem] leading-none
              text-[#927B58]
              sm:text-[2.35rem]
            "
          >
            A journey meant to be.
          </p>

          {/* Fine ornamental divider */}
          <div className="mx-auto mt-7 flex w-24 items-center justify-center gap-2">
            <span className="h-px flex-1 bg-[#AA9672]/60" />
            <span className="h-1 w-1 rotate-45 border border-[#AA9672]" />
            <span className="h-px flex-1 bg-[#AA9672]/60" />
          </div>
        </header>

        {/* Story content */}
        <div
          className="
            grid items-center
            gap-14
            md:grid-cols-[1.05fr_0.95fr]
            md:gap-16
            lg:gap-24
          "
        >
          {/* Photograph */}
          <div className="relative mx-auto w-full max-w-[540px] md:mx-0">

            {/* Offset background frame */}
            <div
              aria-hidden="true"
              className="
                absolute -bottom-3 -right-3
                h-full w-full
                border border-[#A88F66]/55
              "
            />

            {/* Photograph frame */}
            <div
              className="
                relative bg-[#F3EDE1]
                p-2.5
                shadow-[0_18px_50px_rgba(34,45,35,0.13)]
                sm:p-3
              "
            >
              <div
                className="
                  relative aspect-[4/5]
                  overflow-hidden
                  bg-[#DDD5C5]
                  sm:aspect-[5/4]
                "
              >
                <Image
                  src={wedding.images.story}
                  alt="A moment from Anjo and Leanda's story"
                  fill
                  priority
                  sizes="(max-width: 768px) 88vw, 48vw"
                  className="
                    object-cover object-center
                    transition-transform duration-700
                    hover:scale-[1.025]
                  "
                />

                {/* Gentle image toning */}
                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute inset-0
                    bg-gradient-to-t
                    from-[#171D16]/20
                    via-transparent
                    to-transparent
                  "
                />
              </div>

              {/* Small photograph caption */}
              <div
                className="
                  flex items-center justify-between
                  px-2 pb-1 pt-4
                  sm:px-3 sm:pt-5
                "
              >
                <span
                  className="
                    text-[8px] font-medium uppercase
                    tracking-[0.22em]
                    text-[#77745F]
                    sm:text-[9px]
                  "
                >
                  Anjo &amp; Leanda
                </span>

                <span
                  className="
                    font-script text-xl
                    text-[#927B58]
                    sm:text-2xl
                  "
                >
                  A &amp; L
                </span>
              </div>
            </div>
          </div>

          {/* Story text */}
          <div
            className="
              mx-auto w-full max-w-[490px]
              md:mx-0 md:py-5
            "
          >
            <p
              className="
                mb-6 text-[9px] font-medium uppercase
                tracking-[0.24em]
                text-[#927B58]
              "
            >
              How it all began
            </p>

            <div className="space-y-6 sm:space-y-7">
              <p
                className="
                  font-editorial
                  text-[1.12rem] leading-[1.85]
                  text-[#465449]
                  sm:text-[1.28rem]
                  sm:leading-[1.9]
                "
              >
                Some of the most beautiful stories begin in the most unexpected ways. Brought together by our families, what started as a simple introduction slowly blossomed into something special. Through heartfelt conversations and little moments, we discovered a connection that felt meant to be.And now, with grateful hearts, we're looking forward to a lifetime of love, laughter, and memories together.
              </p>

              <p
                className="
                  font-editorial
                  text-[1.12rem] leading-[1.85]
                  text-[#465449]
                  sm:text-[1.28rem]
                  sm:leading-[1.9]
                "
              >
                Now, we&apos;re all set to make a lifetime of memories
                together.
              </p>
            </div>

            {/* Signature */}
            <div className="mt-10 flex items-center gap-4 sm:mt-12">
              <span
                className="
                  font-script text-[2.8rem]
                  leading-none text-[#7D896E]
                "
              >
                A &amp; L
              </span>

              <span className="h-px w-14 bg-[#AA9672]/65" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}