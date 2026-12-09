# Project memory

## Product intent & audience

- Personal cinematic-style birthday website: public experience plus password-protected admin dashboard at `/admin`.
- Entry flow: cinematic welcome screen (headphones request) → password/DOB unlock with butterfly transition → main site with cinematic intro.
- Tracks real visitor and poll data (visitor count, visits, poll responses stored in the database).

## Brand personality & voice

- Emotionally warm, personal, sweet tone — instructions phrased as gentle requests, not technical warnings.
- Luxurious, magical, cinematic feel throughout.

## Visual design & UX direction

- Welcome screen identity: dark glossy liquid-glass background with flowing aurora/galaxy gradients (deep purple, midnight blue, electric pink, lavender, cyan, subtle gold), floating luminous particles/stars/dust, blurred orbs, layered depth; no harsh flashing.
- Heading style: glowing gradient text with smooth-edged light-sweep shine (masked/blurred gloss, no sharp rectangle edges); same smooth flowing-gloss treatment applies to the headphones text.
- Staggered fade-up reveals on entry.
- Decorative doodles (headphones, music notes, sparkles, hearts, animated floats) confined to screen edges — never overlap central text/button.
- Glassmorphism "I'm Ready ✨" button: purple/pink/blue gradient, glowing border, floating animation, hover/ripple effects, click → cinematic fade into password screen.
- One-screen fit, no scrolling on welcome; responsive scaling for mobile; respects `prefers-reduced-motion`.
- Hidden "smile" easter egg at page bottom: appears after ~30s, revealed by 3s hover (long-press on mobile).
- Main site: multiple scrollable animated sections; memories section pauses/resumes music at saved position.
- "Days to build" counter: starts at 0, counts up slowly over ~9.5s (user rejected fast counting). Gating: the count-up must NOT begin until the butterfly transition on the lock screen completes successfully (via `lockReady`); it stays at 0 during the transition.
- Existing music player UI must remain unchanged.
- Admin dashboard surfaces actionable error messages rather than generic failures.

## Decisions, constraints & rationale

- Framework: Vite + React.
- Welcome screen is a separate component layered before the password gate; password logic, birthday content, sections, and music settings untouched (strict preservation rule).
- Welcome copy: secondary line reads "Before you move ahead".
- "I'm Ready" click integrates with existing audio initialization flow (no duplicate audio instances); music starts only after unlock/user interaction; no false headphone-detection claims.
- Background music: single persistent global HTML Audio element; Cloudinary MP3 source; starts on successful unlock, ~4s fade-in, loops, persists across re-renders, silent error handling.
- Butterfly lock transition completion signal (`lockReady`) is the trigger for the counter animation — counter timing is coupled to that state, not to page load.
- Admin function deployed server-side with enhanced error reporting; live admin login/data load unverified from sandbox.

## Open questions & assumptions

- Unverified: admin login/dashboard data load in live preview.
- User should audition welcome-screen transition, butterfly timing, animations, gloss shine, doodles, and counter start on mobile and desktop (timing can't be verified in sandbox).
- Admin auth mechanism/credential management not yet recorded.