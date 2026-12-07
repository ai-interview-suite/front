# InterviewPrep

Web front end for the [AI Interview Service](https://github.com/ai-interview-suite/api).
Upload a resume and a job description, answer five AI-generated questions, get a
scored report, retake it, and chat with an AI coach about your results.

![Interview results page](public/screenshots/results.png)

- **Live:** https://aiinterviewsuite.vercel.app
- **Stack:** Next.js 16, React 19, Tailwind CSS 4

## Setup

Run the [API](https://github.com/ai-interview-suite/api#setup) first.

```bash
npm install
echo "NEXT_PUBLIC_API_BASE_URL=http://localhost:8000" > .env.local
npm run dev
```

Open http://localhost:3000. Use `localhost`, not `127.0.0.1`, or the `Secure`
session cookies are dropped.

## How it works

- `next.config.ts` proxies `/api/*` to the API, so session cookies belong to
  this site. Tokens are httpOnly and never reach JavaScript.
- `src/api/client.ts` refreshes the session once on `401` and retries.
- `src/proxy.ts` redirects signed-out users away from `/dashboard`,
  `/interviews`, `/interview/*` and `/coach`.

## Project layout

```
src/
  app/          Routes: (marketing), (auth), (app)
  api/          API calls, one file per entity
  hooks/        useXxx hooks holding page state
  components/   ui/, interview/, results/, coach/, marketing/
  constants/    Routes, labels, copy
  types/        Shared types
  proxy.ts      Protected-route redirect
```
