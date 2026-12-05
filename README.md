# InterviewPrep

The web front end for the [AI Interview Service](https://github.com/ai-interview-suite/api).
Users sign up, upload a resume and a job description, answer five AI-generated
interview questions, and get a scored report with per-question feedback. An
interview can be retaken with the same or new questions, and every attempt's
report is kept. An AI coach chat explains results, improves weak answers,
tracks progress across attempts and runs practice drills.

Built with Next.js 16, React 19 and Tailwind CSS 4.

![Interview results page](public/screenshots/results.png)

## Live

| | URL |
| --- | --- |
| Frontend | https://aiinterviewsuite.vercel.app |
| API | https://ai-interview-suite-api.onrender.com ([docs](https://ai-interview-suite-api.onrender.com/docs)) |

## Setup

The app needs the API running; follow the setup in the
[api README](https://github.com/ai-interview-suite/api#setup) first.

```bash
npm install
```

Create `.env.local` in this folder (next to `package.json` — Next.js does not read
env files from parent folders) and point it at the API, without a trailing slash:

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

If this is missing, `npm run dev` and `npm run build` stop with "Backend URL is
not configured." The value is read when the server starts, so restart it after
changing it.

## Authentication

The browser never calls the API's domain directly. `next.config.ts` rewrites
`/api/*` on this app to `NEXT_PUBLIC_API_BASE_URL/*`, so the API's session
cookies belong to this site:

- **Sign in.** Login and the Google code exchange set two httpOnly cookies,
  `access_token` (short-lived) and `refresh_token` (7 days). JavaScript never sees
  a token, and API calls send no `Authorization` header: the browser attaches
  the cookies itself. See [Sessions](https://github.com/ai-interview-suite/api#sessions)
  in the api README.
- **Refresh.** When a call gets `401`, `src/api/client.ts` calls
  `/api/auth/refresh` once and retries. Calls that fail at the same time share
  that single refresh. If the refresh fails, it opens `/login?expired=true`.
- **Protected pages.** `src/proxy.ts` runs on the server before `/dashboard`,
  `/interviews` and `/interview/*` render, and redirects to `/login` when there
  is no `refresh_token` cookie. Every other page is public. This is only a quick
  check; the API verifies the token on every request.
- **Sign out.** `POST /api/auth/logout` revokes the session and clears the cookies.

## Google sign-in

"Continue with Google" links straight to the API's `/auth/google/login` (not
through `/api`, because Google returns to the API, which needs its own OAuth
state cookie). The API sends the browser back to
`/auth/google/callback?code=...`, which exchanges the code through
`/api/auth/google/exchange` and so gets the session cookies. The API needs Google OAuth and Redis configured, and its
`FRONTEND_URL` must point at this app; see
[Google sign-in](https://github.com/ai-interview-suite/api#google-sign-in) in
the api README.

## Running

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Use `localhost`, not
`127.0.0.1`: the session cookies are `Secure`, and browsers only accept those
over plain http on `localhost`.

## Deployment

| Part | Host |
| --- | --- |
| Frontend | [Vercel](https://vercel.com), deployed from this repo |
| API | [Render](https://render.com) web service ([api](https://github.com/ai-interview-suite/api#deployment) repo) |
| Database | [Neon](https://neon.tech) serverless PostgreSQL, AWS `ap-southeast-1` |

In the Vercel project, set `NEXT_PUBLIC_API_BASE_URL` to
`https://ai-interview-suite-api.onrender.com` for the Production environment,
then redeploy, since the value is baked in at build time. Vercel uses the
default Next.js build (`npm run build`).

If the Vercel URL changes, or you add a preview or custom domain, add it to the
api's `CORS_ORIGINS` on Render. The api is on Render's free plan, so the first
request after it has been idle can take up to a minute while it wakes up.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Landing page: log in / sign up buttons, features, how it works and app screenshots |
| `/register`, `/login` | Create an account and sign in (the login page also has "Continue with Google") |
| `/auth/google/callback` | Finishes Google sign-in: exchanges the API's one-time code for session cookies, then opens the dashboard |
| `/dashboard` | Upload a resume PDF and job description to start an interview |
| `/interviews` | List of your interviews with the latest attempt's status, score and recommendation; once retaken, also the attempt number and best score; delete an interview after confirming |
| `/interview/[interviewId]` | Answer the five questions of the latest attempt and submit, or of attempt `n` with `?attempt=n` |
| `/interview/[interviewId]/results` | Overall score, recommendation, and each question with your answer and its feedback of the latest attempt, or of attempt `n` with `?attempt=n`; buttons to retake with the same or new questions |
| `/interview/[interviewId]/attempts` | Every attempt of an interview, newest first, with status, score and a link to its results, or "Continue" for any unfinished attempt (including one left behind by a retake); delete an attempt after confirming (not offered for the only attempt) |
| `/coach` | Chat with the AI coach about your own interviews: explain a score, rewrite a weak answer, compare attempts, quiz you on missed topics. Starter prompts on an empty chat; "New chat" starts over |

## Screenshots

The landing page shows these screenshots from `public/screenshots/`. They were
taken from the app running against a mock API with sample data, so no real
user data appears in them.

| Start an interview | Answer questions |
| --- | --- |
| ![Dashboard](public/screenshots/dashboard.png) | ![Interview](public/screenshots/interview.png) |
| **Review your results** | **See your history** |
| ![Results](public/screenshots/results.png) | ![Interviews](public/screenshots/interviews.png) |

If a page's design changes, retake its screenshot at 1280×800 so the landing
page stays accurate.

## Project layout

```
src/
  app/                 Routes (App Router), split into route groups by layout:
    (marketing)/       Landing page, public header
    (auth)/            Login and register
    (app)/             Signed-in pages, app header
  api/                 All API calls, one file per entity
    client.ts          fetch wrapper: /api prefix, refresh-and-retry on 401, errors
    auth.ts            login, register, getMe, logout, Google exchange
    interview.ts       start, list, delete; get, answer, submit and get the
                       result of the latest attempt
    attempt.ts         retake, list and delete attempts; get, answer, submit
                       and get the result of a specific attempt
    coach.ts           send a coach message, load a conversation
    index.ts           re-exports, so code imports from "@/api"
  hooks/               Custom hooks holding page state and side effects
                       (useAuth, useAuthForm, useInterviewForm,
                       useInterviewSession, useInterviewList, useInterviewResult,
                       useInterviewAttempts, useRetakeInterview, useCoachChat)
  components/
    ui/                Reusable building blocks (Button, Card, FormField,
                       PasswordInput, ErrorMessage, ErrorState, Badge,
                       ConfirmDialog, ...)
    interview/         Interview flow, list and attempt pieces (RetakeActions,
                       AttemptListItem, ...)
    results/           Results page pieces (StatCard, ScoreBar, QuestionResultCard)
    coach/             Coach chat (messages, starter prompts, message box)
    marketing/         Landing page pieces (SectionHeader, FeatureCard)
  constants/           Routes, interview limits and labels, auth messages, landing copy
  types/               Shared TypeScript types (auth, interview, coach)
  utils/               Pure helpers: error messages, formatting, cn
  proxy.ts             Redirects signed-out users away from protected pages
public/
  screenshots/         App screenshots used on the landing page and in this README
```

### Conventions

- **Pages only compose.** A page calls one hook and renders components; it does
  not call `fetch` or hold form logic.
- **API calls live in `src/api/<entity>.ts`.** Endpoint paths are written only there.
- **Hooks are named `useXxx`** and the file has the same name (`hooks/useInterviewList.ts`).
- **Shared types live in `src/types`.** Component prop types stay in the component file.
- **Nothing is kept in browser storage**, except the coach's current
  conversation id (`sessionStorage`, per tab), so a reload reopens the chat.
  The messages themselves come from `GET /coach/chat/{id}`. Interview questions
  and saved answers come from `GET /interview/{id}`; tokens live in httpOnly
  cookies.
- **New pages are public.** To require sign-in, add the path to `config.matcher`
  in `src/proxy.ts`.
- **Feedback:** confirm destructive actions with `<ConfirmDialog>` (never
  `window.confirm`), and report the outcome with a toast from `sonner`
  (`toast.success`, `toast.error`, `toast.warning`); `<Toaster>` is in the
  root layout. While a slow action runs (starting, submitting or retaking an
  interview, signing out), show the full-page `<Loader />` from
  `components/loader.tsx` over the page.
- Keep dependencies few: the only UI library is `sonner` (toasts). Class names
  are joined with the small `cn` helper in `utils/cn.ts`.

## Notes and limitations

- A session lasts 7 days of inactivity (the refresh token's lifetime), across
  tabs and browser restarts. After that, the next call opens
  `/login?expired=true`, which shows "Your session has expired".
- The login page shows a message for the `?error=` codes the API adds when
  Google sign-in fails (`google_login_failed`, `google_email_unverified`,
  `account_exists`, `account_disabled`); see `src/constants/auth.ts`.
- The interview page loads its questions and any saved answers from the API, so
  "Continue" works in any browser and opens the first unanswered question. A
  completed interview redirects to its results.
- The `/api` rewrite waits up to 2 minutes for the API (`experimental.proxyTimeout`
  in `next.config.ts`; Next.js gives up after 30 s by default and returns a
  `500`). Starting an interview, submitting it and coach replies all wait on
  the AI; a coach reply makes several AI calls and can take up to a minute. On Vercel,
  rewrites go through Vercel's own proxy, which has its own time limit.
- If the API returns an unhandled `500`, the page shows "Request failed (500)."
  Check the API's terminal for the real error — a wrong `DATABASE_URL` or a
  missing migration is the usual cause.
- Coach replies are shown as plain text with line breaks kept; Markdown is not
  rendered. The API keeps coach conversations in memory, so they disappear when
  it restarts; the chat then starts empty.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
