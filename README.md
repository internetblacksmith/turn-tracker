# MTG Turn Tracker

A Magic: The Gathering turn tracker web application built with React, TypeScript, and Tailwind CSS.

## Quick Start

**Requirements:** Node.js & npm

```bash
npm install
npm run dev
```

App runs at `http://localhost:8080`

## Deploy to GitHub Pages

```bash
npm run build
git push origin main
# Enable GitHub Pages in repo settings (main branch, root folder)
# Visit: https://YOUR_USERNAME.github.io/turn-tracker
```

## Features

- 📱 Responsive design (mobile, tablet, desktop)
- 🔄 MTG turn/phase tracking (5 phases + sub-phases)
- ❤️ 2-player life totals with +/- buttons
- 💾 Game state persistence (localStorage)
- ⌨️ Keyboard shortcuts (arrows, space, R to reset)
- 🌙 Dark mode support
- ✅ Full TypeScript type safety
- 🧪 Zod schema validation

## Available Commands

- `npm run dev` - Start dev server
- `npm run build` - Production build
- `npm run lint` - Check code quality
- `npm run preview` - Preview build locally

## Stack

React 18 • TypeScript • Vite • Tailwind CSS • shadcn/ui • Zod

## Documentation

See `docs/` folder for:
- **MULTIPLAYER_ROADMAP.md** - Multiplayer strategy & options
- **LOCAL_MULTIPLAYER_GUIDE.md** - How to add 2-8 player support
- **MULTIPLAYER_ARCHITECTURE.md** - Technical deep dive
- **GITHUB_PAGES_DEPLOYMENT.md** - Detailed deployment guide

Other docs:
- **CODE_REVIEW.md** - Architecture & code quality analysis
- **IMPROVEMENTS.md** - Recent improvements made
