# Project memory

## Product intent & audience

- Personal cinematic-style birthday website: public experience plus password-protected admin dashboard at `/admin`.
- Entry flow has three stages: cinematic welcome screen → password/DOB unlock → main site with cinematic intro.
- Welcome screen centers on a headphones request ("This will sound immersive with headphones." + warm secondary message with "headphones"/"earbuds" highlighted), encouraging visitors to connect audio before proceeding.
- Tracks real visitor and poll data (visitor count, visits, poll responses stored in the database).

## Brand personality & voice

- Emotionally warm, personal, sweet tone — instructions phrased as gentle requests, not technical warnings.
- Luxurious, magical, cinematic feel throughout.

## Visual design & UX direction

- Welcome screen identity: dark glossy liquid-glass background with flowing aurora/galaxy gradients (deep purple, midnight blue, electric pink, lavender, cyan, subtle gold), floating luminous particles/stars/dust, blurred orbs, layered depth; no harsh flashing.
- Heading style: glowing gradient text with a light-sweep shine — shine must be smooth-edged (masked/blurred gloss, no sharp rectangle edges) with flowing color transitions across the text. Same smooth-gloss expectation applies to the immersive-headphones text (flowing color transition added there too).
- Staggered fade-up reveals on entry.
- Decorative doodles (headphones, music notes, sparkles, glowing hearts, swirls, plus extra cute floating animated doodles) confined to screen edges — must never overlap central text/button; edge decoration is intentionally rich.
- Glassmorphism "I'm Ready ✨" button: purple/pink/blue gradient, glowing border, floating/breathing animation, hover enlarge + light ripple, click ripple → smooth cinematic fade into password screen.
- One-screen fit, no scrolling on welcome; responsive font/spacing/doodle scaling for mobile; respects `prefers-reduced-motion`.
- Hidden "smile" easter egg at page bottom: appears after ~30s, revealed by 3s hover (long-press on mobile).
- Main site: multiple scrollable animated sections; memories section interacts with music (pause/resume at saved position).
- "Days to build" counter: must start at 0 and count up slowly to the final number (~9.5s) — user rejected fast counting; keep cinematic pacing.
- Existing music player UI must remain unchanged.
- Admin dashboard surfaces actionable error messages rather than generic failures.

## Decisions, constraints & rationale

- Framework: Vite + React.
- Welcome screen implemented as a separate component layered before the existing password gate; password logic, birthday content, sections, and music settings untouched (strict preservation rule).
- Welcome copy updated: secondary line reads "Before you move ahead" (replacing "before the surprise").
- "I'm Ready" click integrated with existing audio initialization flow (no duplicate audio instances); music starts only after unlock/user interaction; no false headphone-detection claims.
- Background music: single persistent global HTML Audio element; Cloudinary MP3 source (`res.cloudinary.com/pfrukuux/.../audio.mp3`); starts on successful unlock, ~4s fade-in, loops, persists across re-renders, silent error handling.
- Admin function deployed server-side with enhanced error reporting; live admin login/data load unverified from sandbox.

## Open questions & assumptions

- Unverified: admin login/dashboard data load in live preview.
- User should audition welcome-screen transition, animations, gloss shine, doodles, and slowed counter on mobile and desktop (audio/motion/animation timing can't be verified in sandbox).
- Admin auth mechanism/credential management not yet recorded.