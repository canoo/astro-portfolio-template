# codelogiic.com
A portfolio of passion, built for view, Projects with soul, in every hue.

## What's inside
- Astro 5 + React 19 + Tailwind CSS v4 (via `@tailwindcss/vite`).
- Astro-first layout structure: `RootLayout.astro` for head/meta and `MainLayout.astro` for site chrome.
- Top-left animated H1 on the home page that shuffles through a curated set of display fonts (client-only React component).
- HeroUI Navbar at the top: logo left, page links center, theme toggle right; colors adapt per theme.
- Top-right Sun/Moon theme switch with persisted preference and SSR-safe initialization.
- Minimal backgrounds: off-white (light) and onyx black (dark), no shader background.
- Site logo from local assets (`src/assets/codelogiicLogo.svg`) rendered with the `LiquidMetal` shader using provided parameters (light diamond/white tint, dark circle/#2C5D72 tint); favicon from `src/assets/codelogiicLogo.ico`.
- Footer social icons (Instagram, Threads, YouTube, X, Reddit, GitHub) using `simple-icons`, styled for readable contrast in both light and dark modes.

## Development
- Node 20 LTS recommended.
- Install: `npm ci`
- Dev: `npm run dev`
- Build: `npm run build` then `npm run preview`

## Theming
Set `data-theme` on `<html>` during SSR (in `RootLayout.astro`) and toggle it on the client (via `ThemeSwitch.tsx` and `ThemeToggle.astro`). Tailwind attribute variants like `[data-theme=dark]:` are used for styles. Background shaders render separate light/dark canvases and are shown/hidden via the `data-theme` attribute to avoid costly re-initialization.

## Assets
- Favicon: `src/assets/codelogiicLogo.ico`
- Logo (SVG): `src/assets/codelogiicLogo.svg`
