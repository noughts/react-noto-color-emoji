# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `pnpm dev` - Start development server with demo page at http://localhost:5173/
- `pnpm build` - Build library for production (outputs to dist/)

## Architecture

This is a minimal React component library that displays Google Noto Color Emoji SVG images.

**Core component**: `src/NotoColorEmoji.tsx` - Converts emoji character to Unicode code point and fetches SVG from GitHub's noto-emoji repository.

**Demo**: `src/demo/main.tsx` + `index.html` - Development demo page (excluded from library build).

**Build output**: ES modules (`index.js`) and CommonJS (`index.cjs`) with TypeScript declarations.

## Limitations

- Only supports single code point emojis (no ZWJ sequences or skin tone modifiers)
- Requires network access to fetch SVGs from GitHub
