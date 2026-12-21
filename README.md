# Home Coverage Checker

Mobile-first California homeowner coverage checker. One organization: licensed California contractor, in-house insurance broker, and local program team.

The homepage is a dynamic single-page funnel. Homeowners pick one primary issue, then only see follow-up questions that match that issue.

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Keep `DRY_RUN_WEBHOOK=true` during local work and automated tests so leads never reach the production SARA webhook.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_GOOGLE_PLACES_API_KEY` | No | Google Places Autocomplete. Manual address fields are used when unset. |
| `SARA_WEBHOOK_URL` | No | SARA inbound webhook. Defaults to the inspection-form webhook. |
| `DRY_RUN_WEBHOOK` | Yes for tests | When `true`, `/api/lead` returns the outgoing payload and does not call SARA. |
| `NEXT_PUBLIC_REDTRACK_SCRIPT_URL` | Later | Reserved for Jeremy's RedTrack script. v1 does not inject a script tag. Click IDs and UTMs are still captured. |

Non-production requests may also send `x-dry-run: 1` to `/api/lead`.

## Scripts

- `npm run dev` — local server
- `npm run build` — production build
- `npm run typecheck` — TypeScript
- `npm run lint` — ESLint
- `npm run test:e2e` — Playwright mobile and desktop funnel checks
