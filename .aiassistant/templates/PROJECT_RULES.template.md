---
apply: always
---

---
type: always on
pattern: {{SOURCE_GLOB}}
---

# General Project Rules & Guidelines — Template

This file is a reusable template for code/style/review rules any AI agent (Junie, Gemini, Amazon Q, etc.) can follow in your project. Replace placeholders with project-specific details.

## Naming
- Use clear, descriptive names; avoid cryptic abbreviations.
- Components: PascalCase (e.g., `MainNavbar`).
- Files: match default export component name when applicable.
- Variables/functions: camelCase; constants UPPER_SNAKE_CASE.
- CSS variables/classes: kebab-case; prefer utility frameworks when available.

## Style
- Max line length: 100–120 chars.
- 2-space indentation; no tabs.
- Prettier (or formatter) on save; semicolons if language style prefers.
- Prefer `const`; avoid `var`.
- Order imports: std libs → third-party → aliases → relative, with newlines between groups.

## Structure
- Keep components small and focused; single responsibility when possible.
- Extract reusable UI/components to a shared folder.
- Place page routes under the framework’s pages directory.
- Static assets in `public/`; source assets in `src/assets/`.

## Type Safety
- Enable strict typing when possible (e.g., TypeScript `strict: true`).
- Avoid `any`; justify when unavoidable.
- Type props and public APIs explicitly.

## Framework-specific (customize per project)
- Rendering model: {{RENDERING_MODEL}} (e.g., Astro islands + React client components only when needed).
- Client-only libraries: {{CLIENT_ONLY_LIBS}} must not render on server; use islands or client directives.
- Example directive: `<Widget client:only="react" />`.

## Styling
- Framework: {{STYLING_STACK}} (e.g., Tailwind v3).
- Config file: {{STYLING_CONFIG_FILE}}.
- Content glob: {{STYLING_CONTENT_GLOB}}.
- Plugins: {{STYLING_PLUGINS}}.

## Accessibility
- Keyboard accessibility for all interactive elements.
- Provide `aria-*` labels, roles, and alt text.
- Maintain WCAG AA contrast.
- Visible focus states; avoid removing outlines without replacement.
- Respect `prefers-reduced-motion`.

## Performance
- Optimize images; prefer modern formats.
- Lazy-load non-critical components/assets.
- Minimize client JS; prefer SSR/static where applicable.
- Code-split large bundles.

## Error Handling
- Handle async errors with try/catch and meaningful logs.
- Provide user-friendly fallbacks for failed fetches.
- Guard against null/undefined inputs.

## Security
- Sanitize any HTML; avoid `dangerouslySetInnerHTML` without sanitization.
- Validate and encode user inputs.
- Do not expose secrets in client code; use environment variables.

## Documentation
- Use JSDoc/TSdoc for public components and utilities.
- Document complex logic and decisions inline.
- Keep `README` updated: setup, scripts, deployment, structure.

## Git & CI
- Small, atomic commits with meaningful messages.
- Branch naming: `feature/`, `fix/`, `chore/`, `docs/`.
- Pre-commit: type check, lint, format.
- CI: build, typecheck, lint, test.

## Testing
- Prioritize critical UI and logic paths.
- Snapshot tests only for stable visual components.
- For DOM/React tests, use `jsdom` + Testing Library.

## Dependencies
- Prefer lightweight, well-maintained libraries.
- Keep versions updated; remove unused packages.
- Use local lockfile; avoid global installs.

## Environment & Config
- Manage env vars via `.env*`; ignore in version control.
- Validate env vars via schema if possible.

## Build & Deployment
- Reproducible builds (lockfile required).
- Verify production build locally before deploy.
- Optimize for CDN/edge where applicable.

## Non-Functional Targets (customize)
- Lighthouse ≥ {{LIGHTHOUSE_TARGETS}}.
- First contentful paint target: {{FCP_TARGET}}.
- Total blocking time: {{TBT_TARGET}}.

## Code Owners and Reviews
- At least one peer review for shared components/layout/build config.
- Reviewer ensures adherence to these rules.

## Overrides / Exceptions
- Any deviation must be documented with rationale and follow-up task if temporary.
