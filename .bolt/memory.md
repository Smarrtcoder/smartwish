# Project memory

## Product intent & audience

- Personal cinematic-style website with a public-facing experience plus a password-protected admin dashboard at `/admin`.
- Entry gated by a password/date-of-birth unlock that triggers a cinematic intro.
- Tracks real visitor and poll data (visitor count, visits, poll responses stored in the database).

## Brand personality & voice

- Friendly, casual tone appropriate for the audience (no strong brand constraints recorded yet).

## Visual design & UX direction

- Hidden "smile" easter egg at page bottom: appears after ~30s, revealed by 3s hover (long-press on mobile).
- Multiple scrollable sections with animations; memories section interacts with music (pause/resume at saved position).
- Existing music player UI exists and should remain unchanged.
- Admin dashboard surfaces actionable error messages rather than generic failures.

## Decisions, constraints & rationale

- Framework: Vite + React.
- Background music: single persistent global HTML Audio element; source is now a Cloudinary MP3 (`res.cloudinary.com/pfrukuux/.../audio.mp3`); old bundled music file fully removed.
- Music starts on successful password-unlock (satisfies autoplay policies), fades in ~4s, loops (`loop=true`, `preload="auto"`), persists across sections/animations, never restarts or duplicates on re-render/mount.
- Playback errors handled silently without breaking the site.
- Admin function deployed server-side with enhanced error reporting.
- Live admin login/data load could not be verified from sandbox; user must test `/admin` in preview.
- Database health checks passed; visitor/poll tracking live (2 visitors, 56 visits, 1 poll response at last check).

## Open questions & assumptions

- Unverified: whether admin login and dashboard data load work in the live preview.
- User must audition the new background music in preview (audio can't be verified in sandbox).
- Admin auth appears password-based; exact mechanism and credential management not yet recorded.