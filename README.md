# NoteHub

NoteHub is a Next.js (App Router) application for managing personal notes with registration and
login: creating, viewing, deleting, searching and filtering notes by tag, with SEO metadata, SSR
prefetching and an automatically saved creation draft.

## Environment

Copy `.env.example` to `.env.local` and set the URL of this application:

```
NEXT_PUBLIC_API_URL=http://localhost:3000
```

On Vercel, add the same `NEXT_PUBLIC_API_URL` variable with the production URL of the deployed
application in Project Settings → Environment Variables (without a trailing slash), then redeploy.

## Scripts

- `npm run dev` — start the development server
- `npm run build` — build for production
- `npm run start` — start the production server
- `npm run format` — format code with Prettier

## Features

- Home, notes filter (`/notes/filter/:tag`), note details (`/notes/:id`) and create
  (`/notes/action/create`) pages
- Parallel and intercepted routes: the notes sidebar is rendered through the `@sidebar` slot in
  `app/(private routes)/notes/filter/layout.tsx`, and note preview on soft navigation is an
  intercepted modal route `app/@modal/(.)notes/[id]` rendered in the `modal` slot of the root
  `app/layout.tsx`
- Registration (`/sign-up`), login (`/sign-in`), profile (`/profile`) and profile editing
  (`/profile/edit`) pages
- Route protection with `proxy.ts`: unauthenticated users are redirected from private routes to
  `/sign-in`, authenticated users are redirected from public auth routes to `/profile`
- Authentication is stored in cookies via the server routes in `app/api`
  (`app/api/auth/*`, `app/api/notes/*`, `app/api/users/me`), proxied to
  `https://notehub-api.goit.study`
- SEO metadata (`Metadata` / `generateMetadata`) with Open Graph tags on all pages
- Roboto font via `next/font/google`
- TanStack Query for data fetching, Axios (`withCredentials`) for API requests, Zustand for the
  auth state (`lib/store/authStore.ts`) and the note creation draft (persisted in localStorage)
