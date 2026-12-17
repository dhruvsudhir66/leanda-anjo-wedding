import Image from "next/image";
import { wedding } from "@/config/wedding";

export function Events() {
  const events = [
    { number: "01", label: "The ceremony", title: "Wedding Ceremony", ...wedding.venue.ceremony },
    { number: "02", label: "The celebration", title: "Wedding Reception", ...wedding.venue.reception },
  ];

  return (
    <section id="details" className="relative isolate overflow-hidden bg-[#202e25] px-5 py-14 text-[#f2eadb] sm:px-8 sm:py-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(183,157,112,.13),transparent_65%)]" />
      <Image src="/images/events-wave-right.png" alt="" aria-hidden fill sizes="35vw" className="pointer-events-none -z-10 object-contain object-right-top opacity-[.12]" />
      <div className="mx-auto max-w-4xl">
        <header className="text-center">
          <p className="section-kicker section-kicker-dark">A day to remember</p>
          <h2 className="mt-3 font-editorial text-[clamp(2.8rem,10vw,5rem)] font-light leading-none tracking-[-.04em]">Join us</h2>
          <p className="mt-3 font-script text-3xl text-[#d6c29c] sm:text-4xl">{wedding.date.display}</p>
        </header>
        <div className="mt-9 border-y border-[#c6b18a]/25">
          {events.map((event, index) => (
            <article key={event.number} className={`grid gap-4 py-6 sm:grid-cols-[.9fr_1fr] sm:items-center sm:gap-8 sm:py-8 ${index === 0 ? "border-b border-[#c6b18a]/25" : ""}`}>
              <div>
                <p className="text-[9px] uppercase tracking-[.24em] text-[#c6b18a]">{event.number} · {event.label}</p>
                <h3 className="mt-2 font-editorial text-[2rem] font-light leading-tight sm:text-4xl">{event.title}</h3>
              </div>
              <div className="sm:border-l sm:border-[#c6b18a]/25 sm:pl-7">
                <p className="font-editorial text-xl leading-tight sm:text-2xl">{event.name}</p>
                <p className="mt-1 text-xs tracking-wide text-[#e0d5c1]/70">{event.address}</p>
                <div className="mt-3 flex items-center justify-between gap-4">
                  <p className="text-xs uppercase tracking-[.15em] text-[#d6c29c]">{event.time}</p>
                  <a href={event.mapUrl} target="_blank" rel="noreferrer" className="border-b border-[#c6b18a]/60 pb-1 text-[9px] uppercase tracking-[.18em] text-[#f2eadb] transition-colors hover:text-[#d6c29c]">View location ↗</a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-7 text-center font-script text-3xl text-[#d6c29c] sm:text-4xl">A beautiful day, made even better with you.</p>
      </div>
    </section>
  );
}
