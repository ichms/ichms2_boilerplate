# ichms2 monorepo

## Structure

```
apps/
  todo/               # Next.js todo demo app
libs/
  design-system/      # Shared design system (tokens + components + tailwind preset)
```

## Quick start (pnpm)

```bash
pnpm install
pnpm dev
```

## Design system usage

- Tailwind preset: `libs/design-system/tailwind.config.mjs`
- Shared tokens/styles: `libs/design-system/src/styles/globals.css`
- Components export: `@ichms/design-system`

## App

- Demo app: `apps/todo`
- Shows Input / Button / Badge usage with a todo list.
