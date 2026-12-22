---
applyTo: "**/*.{ts,tsx,js,jsx}"
---

# Data fetching

- Initiate application data fetching only from Server Components, using data-fetching helper functions in the root `/data` directory.
- Do not initiate data fetching from Client Components, Route Handlers, Server Functions, or other application entry points.
- Data-fetching helpers should wrap Drizzle ORM database queries and be called from Server Components.
- Do not use Drizzle ORM or raw SQL directly in Server Components; call the appropriate `/data` helper instead.
