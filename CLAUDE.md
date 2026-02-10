# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — Start Vite dev server with HMR
- `npm run build` — TypeScript type-check (`tsc -b`) then Vite production build
- `npm run lint` — Run ESLint
- `npm run preview` — Preview production build locally

## Architecture

This is a React 19 + TypeScript SPA built with Vite 7.

**Entry flow:** `index.html` → `src/main.tsx` (mounts React root on `#root`) → `src/App.tsx`

No routing, no state management library, no testing framework currently installed. Vanilla CSS for styling.

## TypeScript

Strict mode is enabled. Unused locals and parameters are errors. Target is ES2022 with `react-jsx` transform. Module resolution uses Vite's `bundler` mode.

## Linting

ESLint v9 flat config (`eslint.config.js`). Includes TypeScript-aware rules, React hooks rules, and React refresh rules. The `dist/` directory is ignored.
