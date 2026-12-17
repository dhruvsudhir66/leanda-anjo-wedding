import Image from "next/image";
import { wedding } from "@/config/wedding";

export function Story() {
  return (
    <section id="story" className="paper-section relative overflow-hidden px-5 py-14 text-[#29372d] sm:px-8 sm:py-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 paper-grain opacity-40" />
      <div className="relative mx-auto max-w-5xl">
        <header className="mb-9 text-center sm:mb-12">
          <p className="section-kicker">A little about us</p>
          <h2 className="mt-3 font-editorial text-[clamp(2.65rem,10vw,5.3rem)] font-light leading-[0.98] tracking-[-0.045em]">
            {wedding.story.title}
          </h2>
          <p className="mt-3 font-script text-[2rem] leading-none text-[#8b7654] sm:text-4xl">A journey meant to be.</p>
        </header>

        <div className="grid items-center gap-8 md:grid-cols-[1fr_0.9fr] md:gap-14">
          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="relative aspect-[5/4] overflow-hidden border-[5px] border-[#e7dfcf] shadow-[0_18px_45px_rgba(34,45,35,.15)] sm:aspect-[4/3]">
              <Image src={wedding.images.story} alt="A moment from Anjo and Leanda's story" fill priority sizes="(max-width: 768px) 92vw, 48vw" className="object-cover object-center" />
            </div>
            <span aria-hidden="true" className="absolute -bottom-2 -right-2 -z-10 h-full w-full border border-[#a88f66]/60" />
          </div>

          <div className="mx-auto max-w-xl">
            <p className="font-editorial text-[1.18rem] leading-[1.7] text-[#465449] sm:text-[1.3rem]">
              We didn&apos;t plan to meet each other, but life had other plans. Our families brought us together, and somewhere between the conversations and little moments, we found our person.
            </p>
            <p className="mt-5 font-editorial text-[1.18rem] leading-[1.7] text-[#465449] sm:text-[1.3rem]">
              Now, we&apos;re all set to make a lifetime of memories together.
            </p>
            <div className="mt-7 flex items-center gap-3">
              <span className="font-script text-4xl text-[#6d795f]">A &amp; L</span>
              <span className="h-px w-12 bg-[#a88f66]/70" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
