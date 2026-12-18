# Performance notes — static pages + CDN cache (2026-12-18)

## Problem (measured on the live site)
- Every public page was rendered on the server **on every visit** (`/` took ~0.3-0.6 s to first byte,
  ~1.0-1.9 s to finish streaming). A static file from the same CDN took ~0.15 s.
- Cause: a per-request **CSP nonce**. Next.js can only add a nonce to dynamic pages, so the proxy
  generated a nonce, the layout read it via `headers()`, and each page called `await connection()`.
  That opted every page out of prerendering and the CDN cache.

## What changed and why

### 1. `src/proxy.ts` — CSP without a nonce
```ts
function cspFor(): string {
  const scriptSrc = ["'self'", "'unsafe-inline'", "https://challenges.cloudflare.com", ...];
  // ... same lists for style/img/font/connect/frame as before, plus:
  "form-action 'self'",
}
// no more: nonce, requestHeaders.set("x-nonce"), requestHeaders.set("x-pathname")
```
- **Why:** a static CSP header needs no per-request value, so the page itself can be prerendered.
- **Security trade-off (accepted):** inline scripts are now allowed (`'unsafe-inline'`). Still blocked:
  scripts from any other host (only `self` + Cloudflare Turnstile), plugins/objects, framing, and
  cross-origin base/form targets. `form-action 'self'` is new and tightens form posts.

### 2. `src/app/[locale]/layout.tsx`
- Removed `headers()`, the nonce, `export const instant = false`, and the `isHome` check.
  **Why:** reading request headers made the whole layout dynamic. The Agent-Cursors failsafe `<script>`
  now renders on every page; it does nothing unless `html.ac-run` is set (home only).
- Wrapped `<VisitorTracker />` and `<CommandPalette />` in `<Suspense fallback={null}>`.
  **Why:** they call `usePathname()`; Next requires that inside Suspense to prerender the shell.

### 3. Public pages: removed `await connection()` and `export const instant = false`
Files: `[locale]/page.tsx`, `about`, `contact`, `projects`, `services`, `support`, `testimonials`.
- **Why:** `connection()` explicitly forces per-request rendering. The data these pages read is already
  cached with `"use cache"` + the `content` tag, so prerendering is safe.

### 4. `projects/[slug]/page.tsx` — prerender every project
```ts
export async function generateStaticParams() {
  const projects = await getProjects();
  return routing.locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}
```
- **Why:** tells Next to build each project page (EN + BN) ahead of time. A project added later is
  rendered on its first visit and cached after that.

### 5. `blog/[slug]/page.tsx` — stays dynamic on purpose
```ts
export const instant = false; // live likes/comments are read per request
```
- **Why:** likes/comments change constantly, so post pages keep rendering per request. Blog list,
  category and tag pages also stay dynamic (they use `?q=`/`?page=` search params).

## Result (local production build)
- Home, `/bn`, about, contact, projects, services, support, testimonials, each project: **Static (○)**.
- Home TTFB locally: ~0.16 s (was 0.3-0.6 s + 0.6 s streaming on the live site).
- Admin save → `updateTag("content")` still refreshes cached pages; a 15-minute background refresh
  (`cacheLife` default) covers anything missed.
