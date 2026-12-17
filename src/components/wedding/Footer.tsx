import { wedding } from "@/config/wedding";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#17231c] px-5 py-10 text-center text-[#f2eadb] sm:py-14">
      <span aria-hidden="true" className="mx-auto mb-4 block h-px w-12 bg-[#bda77e]/65" />
      <p className="font-script text-[2.8rem] leading-none sm:text-5xl">{wedding.couple.displayNames}</p>
      <p className="mt-4 text-[9px] uppercase tracking-[.22em] text-[#d5c9b3]/65">{wedding.date.weekday} · {wedding.date.display}</p>
      <p className="mt-6 font-editorial text-sm text-[#d5c9b3]/55">With love, always.</p>
    </footer>
  );
}
