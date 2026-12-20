import { wedding } from "@/config/wedding";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#202E25] px-5 py-12 text-center text-[#F2EADB] sm:py-14">
      <span
        aria-hidden="true"
        className="mx-auto mb-5 block h-px w-12 bg-[#B7A47E]/65"
      />

      <p className="font-script text-[2.8rem] leading-none text-[#F0E7D8] sm:text-5xl">
        {wedding.couple.displayNames}
      </p>

      <p className="mt-4 text-[9px] uppercase tracking-[.22em] text-[#D5C9B3]/65">
        {wedding.date.weekday} · {wedding.date.display}
      </p>

      <p className="mt-6 font-editorial text-sm text-[#D5C9B3]/55">
        With love, always.
      </p>

      <div className="mx-auto mt-9 h-px w-16 bg-[#B7A47E]/25" />

      <div className="mt-6">
        <a
          href="https://wyvernstack.com/events"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] font-medium uppercase tracking-[.2em] text-[#D5C9B3]/75 transition-colors duration-300 hover:text-[#E8D8BD]"
        >
          Crafted by Wyvernstack
        </a>

        <div className="mt-3 flex items-center justify-center gap-4 text-[9px] uppercase tracking-[.16em] text-[#D5C9B3]/45">
          <a
            href="https://wyvernstack.com/events"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-300 hover:text-[#E8D8BD]"
          >
            Website
          </a>

          <span aria-hidden="true">·</span>

          <a
            href="https://www.instagram.com/wyvernstack/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-300 hover:text-[#E8D8BD]"
          >
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}