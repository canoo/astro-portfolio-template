---
apply: always
---

---
type: always on
pattern: src/**/*.{astro,tsx,ts,jsx,js,css}
---

# General Code Review Guidelines

## Naming
- Use clear, descriptive names; avoid abbreviations
- Components: PascalCase (e.g., MainNavbar)
- Files: match default export component name
- Variables/functions: camelCase; constants UPPER_SNAKE_CASE
- CSS variables/classes: kebab-case; Tailwind where possible
- Animation variants: descriptive names (e.g., fadeIn, slideUp)

## Style
- Max line length: 100–120 chars
- 2-space indentation; no tabs
- Use Prettier defaults; run on save
- Prefer const; avoid var
- Single quotes; semicolons required
- Order imports: std libs → libs → aliases → relative, with newlines between groups

## Structure
- Keep components small and focused; one responsibility
- Prefer functional React components; no class components
- Extract reusable UI into src/components
- Place page routes only under src/pages
- Assets in src/assets; public static in /public
- Co-locate animation variants with components or extract to src/animations for reuse

## TypeScript
- Enable strict mode
- No any unless justified with comment
- Type props with explicit interfaces
- Prefer type over interface for unions
- Use readonly where appropriate
- Narrow types and handle undefined explicitly
- Type Framer Motion variants explicitly using Variants type

## React + Astro
- Use React 19 with server components where beneficial; avoid unnecessary client components
- In Astro, use islands for interactivity; keep default static
- Use client:load for animated components; client:visible for below-fold animations
- Memoize expensive components/hooks where necessary
- Avoid prop drilling; use context or composition
- Keys on lists stable and unique

## Framer Motion
- Use client:load or client:visible directive for animated components in Astro
- Prefer variants over inline animation props for reusability and readability
- Use motion components (motion.div, motion.section) for animations
- Leverage useScroll, useTransform for scroll-based animations
- Use AnimatePresence for enter/exit animations; provide unique keys
- Avoid animating expensive properties (e.g., width/height); prefer transform and opacity
- Use layout animations sparingly; they can be expensive
- Set initial prop to prevent flash of unstyled content
- Use whileHover, whileTap, whileInView for interactive/viewport animations
- Extract complex spring/transition configs to constants
- Reduce motion for users with prefers-reduced-motion using useReducedMotion hook
- Stagger children animations with staggerChildren in variants
- Use exit animations to improve perceived performance

## TailwindCSS
- Prefer utility classes; avoid custom CSS unless necessary
- Extract repeated utility sets into @apply or components
- Keep className order logical: layout → box → typography → state → misc
- Dark mode via data-theme or class strategy consistently
- Combine Tailwind with Framer Motion transforms; avoid conflicts

## Accessibility
- All interactive elements keyboard accessible
- Provide aria labels, roles, and alt text
- Maintain color contrast (WCAG AA)
- Focus states visible; no outline: none without replacement
- Use semantic HTML elements
- Respect prefers-reduced-motion; disable/simplify animations for users who prefer reduced motion
- Ensure animations don't interfere with screen readers
- Avoid auto-playing animations longer than 5 seconds without pause control

## SEO
- Each page: unique title, meta description, canonical link
- Use Open Graph and Twitter Card meta
- Generate sitemap and robots.txt
- Use structured data (JSON-LD) where relevant (Person, WebSite)

## Performance
- Optimize images (SVG where possible); use <Image/> or Astro's image utilities
- Lazy-load non-critical components/assets
- Split code; avoid large client bundles
- Prefer SSR/static where possible; minimal JS on client
- Cache headers for static assets
- Keep Framer Motion bundle size in check; tree-shake unused features
- Use will-change CSS sparingly; Framer handles it automatically
- Avoid animating large lists without virtualization
- Limit concurrent animations; stagger or sequence where appropriate

## Error Handling
- Handle async errors with try/catch; log meaningfully
- Provide user-friendly fallbacks for failed fetches
- Guard against null/undefined; fail safely

## Security
- Sanitize any HTML; avoid dangerouslySetInnerHTML
- Validate and encode user inputs
- Use HTTPS-only external resources
- Avoid exposing secrets in client code; use environment variables

## Documentation
- JSDoc/TSdoc for public components and utilities
- Document complex animation logic and variant purposes
- README: setup, scripts, deployment, structure, animation strategy
- Inline comments for complex logic

## Git & CI
- Small, atomic commits with meaningful messages
- Branch naming: feature/, fix/, chore/, docs/
- Pre-commit: type check, eslint, prettier
- CI: build, typecheck, lint, test

## Testing
- Component tests for critical UI and logic
- Snapshot tests for stable visual components
- Test animation variants render correctly (not motion itself)
- Accessibility checks where possible

## Dependencies
- Prefer lightweight libraries; avoid vendor lock-in
- Keep versions updated; remove unused packages
- Use npm scripts; no global installs
- Framer Motion is the sole animation library; avoid mixing with others

## Environment & Config
- Manage env vars via .env, typed with a schema validator
- No secrets committed; .env* in .gitignore
- Configure tsconfig paths for clean imports (e.g., @components/*, @animations/*)

## Build & Deployment
- Build must be reproducible (lockfile required)
- Static output verified locally before deploy
- Optimize for edge/CDN where applicable
- Verify animations work in production build

## Non-Functional Requirements
- Lighthouse: Performance/Best Practices/SEO/Accessibility ≥ 90 on key pages
- First contentful paint < 2s on 3G fast; JS bundle minimal
- Animations smooth at 60fps; test on mid-range devices
- Total blocking time minimal; animations non-blocking

## Code Owners and Reviews
- At least one peer review for changes touching shared components, layout, animations, or build config
- Reviewer ensures adherence to these rules; request changes if violated

## Required Tools
- TypeScript strict
- ESLint + Prettier integrated with Vite/IDE
- Husky or similar for pre-commit hooks
- Tailwind IntelliSense enabled in IDE

## Pull Request Checklist
- Builds locally: npm run build
- Lints and types pass: npm run lint && npm run astro check
- Updated tests and docs as needed
- Screenshots or videos for UI/animation changes
- Test animations on slower devices/connections
- Verify reduced-motion preference respected
- No TODOs or commented-out code left behind

## Override/Exceptions
- Any deviation must be documented in PR with rationale and a follow-up task to revisit if temporary