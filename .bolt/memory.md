# Project memory

## Product intent & audience

- Web app with a public-facing site plus a password-protected admin dashboard at `/admin`.
- Tracks real visitor and poll data (visitor count, visits, poll responses recorded in the database).

## Brand personality & voice

- Friendly, casual tone appropriate for the audience (no strong brand constraints recorded yet).

## Visual design & UX direction

- Includes a hidden "smile" easter egg: appears at page bottom after ~30s wait, revealed by 3s hover (long-press on mobile).
- Admin dashboard surfaces actionable error messages to the user rather than generic failures.

## Decisions, constraints & rationale

- Framework: Vite + React.
- Admin function is deployed server-side with enhanced error reporting so failures are visible in the dashboard.
- Live admin login/data load could not be verified from the sandbox; user must test `/admin` in preview.
- Database health checks passed; visitor/poll tracking is live (2 visitors, 56 visits, 1 poll response at last check).

## Open questions & assumptions

- Unverified: whether admin login and dashboard data load work in the live preview.
- Admin auth appears password-based; exact mechanism and credential management not yet recorded.