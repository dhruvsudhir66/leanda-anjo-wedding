"use client";

import { wedding } from "@/config/wedding";
import { useCountdown } from "@/hooks/useCountdown";
import { SectionHeading } from "@/components/wedding/SectionHeading";

export function Countdown() {
  const timeLeft = useCountdown(wedding.date.iso);
  const units = [
    { label: "Days", value: timeLeft?.days ?? 0 },
    { label: "Hours", value: timeLeft?.hours ?? 0 },
    { label: "Minutes", value: timeLeft?.minutes ?? 0 },
    { label: "Seconds", value: timeLeft?.seconds ?? 0 },
  ];

  return (
    <section className="bg-[var(--forest)] px-6 py-24 text-white sm:py-28">
      <SectionHeading eyebrow="COUNTING DOWN TO FOREVER" title="Until we say I do" light />
      <div className="mx-auto mt-14 grid max-w-2xl grid-cols-4 gap-3 sm:gap-8">
        {units.map((unit) => (
          <div className="text-center" key={unit.label}>
            <div className="font-editorial text-4xl tabular-nums sm:text-6xl">{String(unit.value).padStart(2, "0")}</div>
            <div className="mt-3 text-[8px] uppercase tracking-[.2em] text-white/65 sm:text-[9px]">{unit.label}</div>
          </div>
        ))}
      </div>
      <p className="mt-12 text-center text-[9px] uppercase tracking-[.25em] text-white/65">{wedding.date.weekday} · {wedding.date.display}</p>
    </section>
  );
}
