import { Hero } from "@/components/wedding/Hero";
import { Story } from "@/components/wedding/Story";
import { TheCouple } from "@/components/wedding/TheCouple";
import { Gallery } from "@/components/wedding/Gallery";
import { Events } from "@/components/wedding/Events";
import { FinalInvitation } from "@/components/wedding/FinalInvitation";
import { Footer } from "@/components/wedding/Footer";
import { MusicPlayer } from "@/components/wedding/MusicPlayer";

export default function InvitationPage() {
  return (
    <main className="overflow-hidden bg-[var(--forest-deep)]">
      <MusicPlayer />
      {/* <Navigation /> */}
      <Hero />
      <Story />
      <TheCouple />
      <Gallery />
      <Events />
      <FinalInvitation />
      <Footer />
    </main>
  );
}
