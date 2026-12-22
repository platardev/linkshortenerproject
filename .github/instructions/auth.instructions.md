---
applyTo: "app/**/*.ts,app/**/*.tsx,components/**/*.ts,components/**/*.tsx,lib/**/*.ts,lib/**/*.tsx,proxy.ts,middleware.ts"
---

# Authentication

- Clerk is the only authentication provider for this app. Do not add or use another auth provider, custom sign-in/session system, or hand-rolled cookie or token authentication.
- Before generating or changing Clerk-related code, consult the `clerk-nextjs-patterns` skill and its relevant references. Follow the patterns for the installed `@clerk/nextjs` version; do not rely on remembered or outdated APIs.
- Use Clerk's server APIs in Server Components, Route Handlers, and Server Functions, and its client hooks only in Client Components. Follow the skill's guidance for async auth APIs, authorization, and cache boundaries.
- Protect each page, Route Handler, and Server Function that requires authentication at that resource. Middleware or `proxy.ts` configuration alone does not replace these checks.
- Keep `clerkMiddleware()` bare unless the skill's version-specific guidance requires otherwise. Do not add deprecated `createRouteMatcher` patterns for new code.
