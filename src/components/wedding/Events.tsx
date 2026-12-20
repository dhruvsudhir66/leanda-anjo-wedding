import Image from "next/image";
import { wedding } from "@/config/wedding";

export function Events() {
  const events = [
    {
      title: "Wedding Ceremony",
      ...wedding.venue.ceremony,
    },
    {
      title: "Wedding Reception",
      ...wedding.venue.reception,
    },
  ];

  return (
    <section
      id="details"
      className="relative isolate overflow-hidden bg-[#202E25] px-6 py-24 text-[#F2EADB] sm:px-8 sm:py-32"
    >
      {/* Soft background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(183,157,112,0.11),transparent_65%)]"
      />

      {/* Decorative wave */}
      <Image
        src="/images/events-wave-right.png"
        alt=""
        aria-hidden="true"
        fill
        sizes="35vw"
        className="pointer-events-none -z-10 object-contain object-right-top opacity-[0.055]"
      />

      <div className="relative mx-auto max-w-5xl">
        {/* Heading */}
        <header className="text-center">
          <p className="text-[9px] font-medium uppercase tracking-[0.35em] text-[#C6B18A]">
            Save the date
          </p>

          <h2 className="mt-5 font-editorial text-[clamp(3.2rem,9vw,5.4rem)] font-light leading-none tracking-[-0.045em] text-[#F2EADB]">
            Join us
          </h2>

          <p className="mt-5 font-script text-3xl text-[#D6C29C] sm:text-4xl">
            {wedding.date.display}
          </p>
        </header>

        {/* Event details */}
        <div className="mx-auto mt-16 grid max-w-4xl md:mt-20 md:grid-cols-2">
          {events.map((event, index) => (
            <article
              key={event.title}
              className={`relative flex flex-col items-center px-4 py-10 text-center sm:px-8 sm:py-12 ${
                index === 0
                  ? "border-b border-[#C6B18A]/25 md:border-b-0 md:border-r"
                  : ""
              }`}
            >
              {/* Event title */}
              <p className="text-[9px] font-medium uppercase tracking-[0.28em] text-[#C6B18A]">
                {event.title}
              </p>

              {/* Venue */}
              <h3 className="mt-6 max-w-sm font-editorial text-[1.8rem] font-light leading-snug tracking-[-0.02em] text-[#F2EADB] sm:text-[2rem]">
                {event.name}
              </h3>

              <p className="mt-5 font-editorial text-xl font-light tracking-wide text-[#e3dbcc]">
                {event.city}
              </p>

              {/* Time */}
              <p className="mt-5 font-editorial text-xl font-light tracking-wide text-[#D6C29C]">
                {event.time}
              </p>

              {/* Location link */}
              <a
                href={event.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-7 inline-flex items-center gap-2 border-b border-[#C6B18A]/40 pb-1.5 text-[9px] font-medium uppercase tracking-[0.22em] text-[#F2EADB]/80 transition-colors duration-300 hover:border-[#D6C29C] hover:text-[#D6C29C]"
              >
                View location

                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                >
                  ↗
                </span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}