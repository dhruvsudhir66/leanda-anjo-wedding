# Anjo & Leanda — mobile-first refinement

## What changed
- Reworked the type system around Cormorant Garamond (editorial headings/body accents), Allura (names/signatures), and DM Sans (small labels and controls).
- Tightened mobile section spacing, heading scales, gallery gutters, and RSVP controls.
- Harmonised the palette around deep forest green, warm ivory, muted olive, and champagne.
- Replaced the delayed cover fade/navigation timeout with immediate prefetched navigation. The document background is now deep forest green so a route handoff cannot expose the old beige body background.
- Added a persistent audio provider so music started from the Open Invitation gesture continues after navigation. The fixed player on the invitation page provides play/pause.
- Added an original, gentle instrumental loop at `public/music/our-wedding-song.wav`. It is a locally generated composition for this invitation, not a commercial recording.

## Music
Music begins only when the guest clicks **Open Invitation**, in keeping with browser autoplay rules. The player remains available at the top-right of the invitation page. Replace `public/music/our-wedding-song.wav` with a properly licensed audio file if the couple has a preferred track; keep the same filename or update `MusicProvider.tsx`.

## Before publishing
1. Run `npm ci` and `npm run build`.
2. Confirm the venue names, addresses, map links, RSVP deadline, and date in `src/config/wedding.ts`.
3. Configure the RSVP Apps Script endpoint in `src/components/wedding/FinalInvitation.tsx` if the RSVP form is to submit to Google Sheets. The uploaded project currently contains a placeholder endpoint, so this redesign does not claim that submissions are connected.
4. Test on a real phone, including the Open Invitation action, music playback, gallery lightbox, and RSVP form.

The Save the Date cover image and the existing Hero video remain in place; the handoff and responsive typography/layout have been refined around them.
