# Landing page — design proposal

A proposed public landing page for Uniwatcher, built as a working demo rather
than a slide deck, so it can be clicked instead of imagined.

**Read this first: it is a visual direction, not production code.**

- **The branding is placeholder.** The page is dressed as "ChangeEagle", the
  working name it was designed under. Every logo, wordmark, headline and piece
  of body copy is a stand-in for yours. Please judge the layout, typography,
  spacing, motion and page structure — not the name or the product story.
- **Nothing is wired to a backend.** The form validates and normalises input,
  then stops with a message. No monitor is created, no request is sent.
- **Different stack from this repo.** Next.js 16 / React 19 / Tailwind v4,
  where the app here is Oracle JET 14 + Flask. It lives in its own directory
  and touches nothing outside it. It is not meant to be merged as-is.
- **No pipelines.** Nothing in this directory is wired to CI or deployment.

## What it looks like

![Hero](./preview/hero.png)

![Full page](./preview/full-page.png)

![Mobile](./preview/mobile.png)

## Running it

Needs Node 20.9 or newer (Node 22 recommended — see `.nvmrc`). The app in the
repo root pins Node >= 12, so use a version manager if you switch between them.

```bash
cd design-proposal
pnpm install
pnpm dev
```

Then open http://localhost:3000.

`pnpm build` produces a static prerender of the page; there is no server-side
logic to run.

## What is in here

| Path | What it is |
|---|---|
| `app/` | Route, root layout, design tokens (`globals.css`) |
| `components/` | Page sections — hero, proof panel, channels, pricing, FAQ |
| `components/ui/` | shadcn/ui primitives, normalised to the token set |
| `lib/copy.ts` | All visible text, English and Swedish, in one file |
| `scripts/check-tokens.mjs` | Guard that fails on raw hex, arbitrary values and inline styles |
| `DESIGN.md` | The design rationale — why each decision was made (written in Swedish) |
| `preview/` | The screenshots above |

Every visible string lives in `lib/copy.ts`, so replacing the placeholder copy
with real Uniwatcher copy is one file, not a hunt through components. The page
ships English and Swedish with a switcher in the header; a locale can be dropped
by deleting its object.

## Notes on a few decisions

**Design tokens, no raw values.** Colours are OKLCH tokens in `app/globals.css`.
No hex, no arbitrary Tailwind values, no inline styles for anything visual —
`pnpm check:tokens` fails the build if any appear. Retheming is editing one
block of variables.

**The URL field accepts addresses as people say them.** `example.com`,
`www.example.com/pricing?x=1` and `example.com:8080/x` all work; the scheme is
inferred. Bare words with no dot, and `javascript:` / `data:` URLs, are
rejected. The field keeps what you typed and echoes back the address it
resolved once you submit.

**Accessibility floor.** Responsive to 360px, visible keyboard focus on
everything interactive, WCAG AA contrast, and `prefers-reduced-motion`
respected throughout — the animated hero falls back to a still frame rather
than a stripped one.

**One known issue**, pre-existing and left alone: `components/locale-provider.tsx`
trips `react-hooks/set-state-in-effect`. It works, but it would want a rewrite
before this went anywhere near production.
