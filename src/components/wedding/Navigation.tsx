import Link from "next/link";
import { wedding } from "@/config/wedding";
import { Monogram } from "@/components/wedding/Monogram";

export function Navigation() {
  return (
    <nav aria-label="Invitation navigation" className="absolute left-0 right-0 top-0 z-20 flex items-center justify-between px-6 py-6 text-white sm:px-12">
      <Link href="/" className="text-[9px] uppercase tracking-[.24em] text-white/80 hover:text-white">Save the date</Link>
      <Monogram />
      <a href="#rsvp" className="text-[9px] uppercase tracking-[.24em] text-white/80 hover:text-white">RSVP</a>
    </nav>
  );
}
