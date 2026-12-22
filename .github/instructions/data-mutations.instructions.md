---
applyTo: "**/*.{ts,tsx}"
---

# Data mutations

- Perform all application data mutations through Server Actions. Do not mutate data from Client Components, Server Components, Route Handlers, or other entry points directly.
- Call Server Actions from Client Components. Keep the action boundary explicit with `"use server"` and use `"use client"` only for components that invoke the action.
- Give every Server Action a strict, explicit TypeScript argument type. Do not accept `FormData`; read form values in the Client Component and pass a typed object instead.
- Treat all values received by a Server Action as untrusted. Validate the complete input with a Zod schema in the action before calling any data helper. Return or report validation errors using the app's established error-handling pattern.
- Server Actions must not contain raw SQL or access Drizzle directly. Delegate persistence to helper functions in the root `/data` directory.
- Data helpers in `/data` should encapsulate the Drizzle ORM queries. Keep database access and query details in those helpers; Server Actions should coordinate validation, authorization, and the helper call.
- Follow the app's existing authentication and authorization requirements in every Server Action that mutates protected data. Never rely on client-side checks for authorization.
