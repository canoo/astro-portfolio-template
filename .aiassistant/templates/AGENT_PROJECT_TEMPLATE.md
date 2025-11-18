# Agent Project Template — {{PROJECT_NAME}}

Purpose: A single, agent-agnostic file any AI agent (Junie, Gemini, Amazon Q, etc.) can use to quickly understand and work within this project.

## Snapshot
- Date prepared: {{DATE}}
- Maintainers: {{MAINTAINERS}}
- Repo URL: {{REPO_URL}}
- Primary language/framework: {{STACK_SUMMARY}}

## Stack
- Runtime: {{RUNTIME}} (e.g., Node 20 LTS)
- Framework(s): {{FRAMEWORKS}} (e.g., Astro 5 + React 19)
- UI/Styles: {{UI_LIBS}} (e.g., Tailwind v3 + Material Tailwind)
- Animation: {{ANIMATION_LIBS}} (e.g., framer-motion)
- Testing: {{TESTING_LIBS}} (e.g., Vitest, Testing Library)
- Build tooling: {{BUILD_TOOLS}} (e.g., Vite 6)

## Build / Run
- Install: `npm ci` (or `npm install`)
- Dev: `npm run dev`
- Build: `npm run build`
- Preview: `npm run preview`
- Test: `npm run test`
- Node version: {{NODE_VERSION_REQUIREMENT}}

## File Layout
- Pages: `{{PATH_PAGES}}`
- Components: `{{PATH_COMPONENTS}}`
- Layouts: `{{PATH_LAYOUTS}}`
- Styles: `{{PATH_STYLES}}`
- Public assets: `{{PATH_PUBLIC}}`
- Config: `{{PATH_CONFIG}}`

## SSR / Islands / Client-only
- Notes: {{SSR_NOTES}}
  - If a library is not SSR-safe, render in an island or as client-only.
  - Example pattern (Astro): `<SomeWidget client:only="react" />`.

## Tailwind / Styling
- Tailwind config: {{TAILWIND_CONFIG_FILE}}
- Content glob: {{TAILWIND_CONTENT_GLOB}}
- Plugins: {{TAILWIND_PLUGINS}}
- Strategy: {{DARK_MODE_STRATEGY}}

## Environment
- Env file(s): {{ENV_FILES}} (e.g., `.env`, `.env.local`)
- Required variables: {{ENV_VARS_LIST}}
- Secrets management: {{SECRETS_MANAGEMENT}}

## Rules / Conventions
- Naming: {{NAMING_RULES}}
- Types: {{TS_STRICTNESS}}
- Linting/formatting: {{LINT_FORMAT}}
- Git: {{GIT_CONVENTIONS}}
- PR checklist: {{PR_CHECKLIST_LOCATION}}

## Testing
- Default environment: {{TEST_ENV}} (e.g., node)
- For DOM/React tests: set `test.environment: 'jsdom'` and install `@testing-library/*`.
- Critical test focus areas: {{TEST_FOCUS}}

## Performance Hygiene
- Images: use `loading="lazy"`, `decoding="async"`; constrain sizes.
- Keep islands small; avoid unnecessary client JS.
- Code-split where possible.

## Accessibility & SEO
- Accessibility: {{A11Y_RULES}}
- SEO: unique titles/meta; sitemaps if applicable.

## How to Ask an Agent (keep tokens low)
- Start with: "Analysis only (no edits)" or "Code changes allowed".
- Provide exact file paths and intended outcome.
- Example: Code changes allowed. Update `path/to/file.ext`: <describe change>.

## Don’ts
- {{DONTS_LIST}}

## Known Pitfalls
- {{PITFALLS}}

## Contact / Approvals
- Code owners: {{CODE_OWNERS}}
- Review rules: {{REVIEW_RULES}}

---
Fill in placeholders and commit this file into the repo at `.aiassistant/AGENT_PROJECT.md` for easiest discoverability by tools.
