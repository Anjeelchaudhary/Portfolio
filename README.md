# Anjeel Chaudhary — Portfolio ✏️

A hand-drawn, whiteboard-themed portfolio built with Next.js. Education,
experience, projects, and other portfolio details will be added soon.

## Run it

```bash
npm run dev      # start dev server → http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Profile assistant

The chat widget answers questions using the profile, education, projects, and
skills in [`lib/data.ts`](lib/data.ts). Gemini is the production provider. A
local-only GitHub Copilot SDK provider is also available for development.

1. Copy `.env.example` to `.env.local` and set `GEMINI_API_KEY` to your key from
   [Google AI Studio](https://aistudio.google.com/apikey).
2. Set `CHAT_PROVIDER=gemini` to use Gemini (the default) and optionally change
   `GEMINI_MODEL` to a model available to your Gemini API key.
3. To test the Copilot SDK locally, set `CHAT_PROVIDER=copilot-sdk` and either
   sign in with Copilot CLI credentials or set `COPILOT_GITHUB_TOKEN`. You need
   a GitHub Copilot subscription for that authentication method; the optional
   `COPILOT_MODEL` defaults to `auto`.
4. Run `npm run dev` to try the assistant locally. Restart the server after
   changing environment variables.
5. For deployment, use a host that runs Next.js server routes (such as Vercel)
   and add the environment variables in the host's server settings.

The Copilot SDK provider is deliberately disabled in production; use Gemini for
the public site. Keep API keys private, set usage limits in Google AI Studio,
and never add credentials to a `NEXT_PUBLIC_` variable. The Copilot SDK is
different from GitHub Models, whose inference API has been retired.

## Editing your content

**Everything is in one file:** [`lib/data.ts`](lib/data.ts). No component edits
needed — change text there and the site updates.

- `profile` — name, title, tagline, location, email, socials, intro blurb
- `milestones` — education and work experience (`kind: "education" | "work"`),
  in order. The drawn line and dots are generated automatically from this list.
- `projects` — the sticky notes. Pick a `color`
  (`yellow | pink | blue | green | orange | purple`) and add `tags`.
- `skillGroups` — the toolbox clusters.
- `openSource` / `blogs` — extras. Add real URLs to `blogs[].link`.

## How it works

The site uses reusable scrapbook-style components, doodles, and animations to
present portfolio content. Fonts are loaded via `next/font` in `app/layout.tsx`.

## Theme

Whiteboard palette and tokens live in [`app/globals.css`](app/globals.css)
(`--color-marker-*`, sticky-note colors, the dot-grid board background).

---

Built with Next.js, Tailwind CSS v4, and Framer Motion.