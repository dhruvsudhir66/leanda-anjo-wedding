# Wedding Invitation — Leanda & Anjo project structure

This starter is organized to follow the same architectural conventions used by the Leanda–Anjo Betrothal template: `src/app`, `src/components/wedding`, `src/components/animations`, `src/components/providers`, `src/config`, `src/hooks`, `src/lib`, `src/types`, and `public/images`.

## Run locally
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

## Routes
- `/` — Save the Date entrance page.
- `/invitation` — Main invitation sections.

## Customize
Edit `src/config/wedding.ts`. Replace demo image URLs with approved local assets under `public/images/`.

## Structure
```text
src/
  app/
    invitation/page.tsx
    globals.css
    layout.tsx
    page.tsx
  animations/
    scroll.ts
    transitions.ts
    variants.ts
  components/
    wedding/
      SaveTheDate.tsx
      Monogram.tsx
      Navigation.tsx
      Hero.tsx
      Story.tsx
      TheCouple.tsx
      Countdown.tsx
      Events.tsx
      Gallery.tsx
      Lightbox.tsx
      Venue.tsx
      MusicPlayer.tsx
      FinalInvitation.tsx
      Footer.tsx
    animations/
      FadeUp.tsx
      Reveal.tsx
      Parallax.tsx
    providers/
      SmoothScrollProvider.tsx
  config/wedding.ts
  hooks/useCountdown.ts
  lib/utils.ts
  types/wedding.ts
public/
  images/
    gallery/
    decorations/
  music/
```

The Save the Date and main invitation remain separate routes. The RSVP is a demo email link; connect a backend before production. The image and music directories are ready for the actual invitation assets.
