import Image from "next/image";
import { wedding } from "@/config/wedding";

export function Events() {
  const events = [
    {
      number: "01",
      label: "The ceremony",
      title: "Wedding Ceremony",
      ...wedding.venue.ceremony,
    },
    {
      number: "02",
      label: "The celebration",
      title: "Wedding Reception",
      ...wedding.venue.reception,
    },
  ];

  return (
    <section
      id="details"
      className="relative isolate overflow-hidden bg-[#202E25] px-5 py-24 text-[#F2EADB] sm:px-8 sm:py-32 lg:py-36"
    >
      {/* Background atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_5%,rgba(183,157,112,0.12),transparent_65%)]"
      />

      <Image
        src="/images/events-wave-right.png"
        alt=""
        aria-hidden="true"
        fill
        sizes="35vw"
        className="pointer-events-none -z-10 object-contain object-right-top opacity-[0.07]"
      />

      <div className="relative mx-auto max-w-5xl">
        {/* Section heading */}
        <header className="mx-auto max-w-2xl text-center">
          <div className="mb-7 flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-[#C6B18A]/50" />

            <p className="section-kicker section-kicker-dark">
              The wedding day
            </p>

            <span className="h-px w-10 bg-[#C6B18A]/50" />
          </div>

          <h2 className="font-editorial text-[clamp(3.2rem,9vw,5.8rem)] font-light leading-[0.95] tracking-[-0.045em] text-[#F2EADB]">
            Join us
          </h2>

          <p className="mt-6 font-script text-3xl text-[#D6C29C] sm:text-4xl">
            {wedding.date.display}
          </p>

          <p className="mx-auto mt-5 max-w-md text-[11px] font-light leading-7 tracking-wide text-[#E0D5C1]/65 sm:text-xs">
            With joyful hearts, we invite you to be part of our special day
            and celebrate the beginning of our forever.
          </p>
        </header>

        {/* Event details */}
        <div className="mt-16 border-t border-[#C6B18A]/25 sm:mt-20">
          {events.map((event, index) => (
            <article
              key={event.number}
              className={`grid gap-8 py-10 sm:grid-cols-[0.8fr_1.2fr] sm:items-center sm:gap-12 sm:py-14 lg:gap-20 ${
                index !== events.length - 1
                  ? "border-b border-[#C6B18A]/25"
                  : ""
              }`}
            >
              {/* Event title */}
              <div>
                <p className="text-[9px] font-medium uppercase tracking-[0.3em] text-[#C6B18A]">
                  {event.number}
                  <span className="mx-3 text-[#C6B18A]/40">/</span>
                  {event.label}
                </p>

                <h3 className="mt-5 max-w-sm font-editorial text-[2.4rem] font-light leading-[1.08] tracking-[-0.035em] text-[#F2EADB] sm:text-[3.1rem]">
                  {event.title}
                </h3>
              </div>

              {/* Venue information */}
              <div className="sm:border-l sm:border-[#C6B18A]/25 sm:pl-10 lg:pl-14">
                <p className="text-[9px] font-medium uppercase tracking-[0.25em] text-[#C6B18A]/75">
                  Venue
                </p>

                <h4 className="mt-3 font-editorial text-2xl font-normal leading-snug text-[#F2EADB] sm:text-[2rem]">
                  {event.name}
                </h4>

                <p className="mt-3 max-w-md text-xs font-light leading-7 tracking-wide text-[#E0D5C1]/65 sm:text-[13px]">
                  {event.address}
                </p>

                {/* Time and location */}
                <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-5">
                  <div>
                    <p className="text-[8px] font-medium uppercase tracking-[0.25em] text-[#C6B18A]/65">
                      Time
                    </p>

                    <p className="mt-2 font-editorial text-lg text-[#D6C29C]">
                      {event.time}
                    </p>
                  </div>

                  <a
                    href={event.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-3 border-b border-[#C6B18A]/45 pb-2 text-[9px] font-medium uppercase tracking-[0.2em] text-[#F2EADB] transition-colors duration-300 hover:border-[#D6C29C] hover:text-[#D6C29C]"
                  >
                    View location
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    >
                      ↗
                    </span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Closing message */}
        <div className="mt-12 text-center sm:mt-16">
          <div className="mx-auto mb-7 h-px w-12 bg-[#C6B18A]/45" />

          <p className="font-script text-[2rem] leading-tight text-[#D6C29C] sm:text-[2.7rem]">
            A beautiful day, made even better with you.
          </p>
        </div>
      </div>
    </section>
  );
}