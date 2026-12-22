---
applyTo: "app/**/*.tsx,app/**/*.css,components/**/*.tsx"
---

# UI implementation

- Build application UI with shadcn/ui components. Before creating a custom UI component or control, check whether shadcn/ui already provides one and compose its components where possible. Create app-specific components only when composition cannot reasonably meet the requirement; explain why they are necessary.
- Check the installed shadcn configuration and components before using them (`npx shadcn@latest info`). This project uses the Base UI primitive library, so follow its APIs rather than Radix-specific examples. Use the project's configured aliases and `lucide-react` icons.
- When using or adding a shadcn component, consult its current documentation with `npx shadcn@latest docs <component>` and follow the linked usage guidance. Add missing components with `npx shadcn@latest add <component>`; do not recreate their behavior with custom markup.
- Compose complete, accessible components: use shadcn `Field` components for forms, `Card` subcomponents for cards, and the appropriate shadcn overlay, feedback, navigation, and empty-state components. Preserve keyboard access, labels, and required titles.
- Use semantic theme tokens and built-in component variants. Keep `className` for layout, use `cn()` for conditional classes, and prefer `gap-*` over `space-*`. Avoid raw colors, manual dark-mode color overrides, and custom CSS when existing component variants or theme tokens suffice.
- Keep server components as the default. Add `"use client"` only where interactivity or browser APIs require it.
- After UI changes, run the relevant project checks, such as `npm run lint` and `npm run build`.
