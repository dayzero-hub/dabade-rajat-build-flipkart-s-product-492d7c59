# Flipkart Product Listing Page — DayZer0 Template

Starter template for the **"Build Flipkart's product listing page"** project at DayZer0.

## Get started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) — you'll see 500 unstyled products. No filters work yet.

## What you need to build

### 1. `src/components/FilterSidebar.tsx`
Wire up the filter UI to URL search params. Every `TODO` comment is a specific requirement.

### 2. `src/components/ProductGrid.tsx`
The virtual scroll is stubbed in — the `useVirtualizer` call is there but the render pattern below it uses a plain `map`. Replace the inner rendering with the virtualizer's `getVirtualItems()` pattern.

## Tech stack

- React 18 + TypeScript + React Router v6
- `@tanstack/react-virtual` for virtual scroll
- Vite 5

## Submitting

Open a PR to `main`. Include `Closes #N` for every issue. Raj reviews automatically.
