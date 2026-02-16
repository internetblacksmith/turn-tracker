# Agents & Development Guidelines

## Commands

### Build & Development
```bash
npm run dev              # Start dev server (Vite, http://localhost:8080)
npm run build           # Production build (output: dist/)
npm run build:dev       # Development mode build
npm run lint            # Check code quality with ESLint
npm run preview         # Preview production build locally
```

### Testing
```bash
npm test                # Run all tests (uses Vitest by convention)
npm test -- --watch     # Run tests in watch mode
npm test gameLogic      # Run single test file
npm test -- --ui        # Open test UI
```

## Code Style & Standards

### Imports
- **Order**: External imports → internal imports → relative imports
- **Path Aliases**: Always use `@/*` for internal imports (e.g., `@/components`, `@/lib`)
- **Alphabetical**: Sort imports alphabetically within each group
- **No barrel exports**: Import directly from source files

**Example:**
```typescript
import { useCallback, useState } from "react";
import { PHASES } from "@/lib/constants";
import { useGameState } from "@/hooks/useGameState";
import { LifeCounterPanel } from "./LifeCounterPanel";
```

### Formatting
- **Indentation**: 2 spaces (never tabs)
- **Line length**: ~100 characters (soft limit)
- **Utility classes**: Use `cn()` from `@/lib/utils` for conditional Tailwind classes
- **Files**: One component per file, descriptive filenames in PascalCase

### Types & Interfaces
- **No `any`**: Use specific types instead (e.g., `unknown` then narrow type)
- **Interfaces for props**: Define component props with `interface ComponentNameProps {}`
- **Type aliases**: Use for union types, primitives, or complex unions
- **Optional fields**: Use `?:` sparingly; prefer sensible defaults
- **Readonly**: Use for immutable structures when appropriate

**Example:**
```typescript
interface LifeCounterPanelProps {
  playerName: string;
  life: number;
  isActive: boolean;
  onLifeChange: (newLife: number) => void;
}

type PlayerIndex = 0 | 1;
```

### Naming Conventions
- **Components**: PascalCase (e.g., `TurnTracker`, `LifeCounterPanel`)
- **Functions/variables**: camelCase (e.g., `updateGameState`, `currentPhase`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `PHASES`, `STORAGE_KEY`)
- **Custom hooks**: Start with `use` (e.g., `useGameState`, `useHoldToRepeat`)
- **Booleans**: Prefix with `is`, `has`, `should`, `can` (e.g., `isActive`, `hasSubPhases`)
- **Handlers**: Start with `on` or `handle` (e.g., `onLifeChange`, `handleSave`)

### Error Handling
- **Async operations**: Wrap in try-catch blocks
- **Validation**: Use Zod schemas for runtime validation (see `useGameState.ts`)
- **Fallbacks**: Always provide sensible defaults on error
- **Console**: Use `console.error()` for errors, never silent failures

**Example:**
```typescript
try {
  const validated = GameStateSchema.parse(parsed);
  setGameState(validated);
} catch (error) {
  console.error("Failed to load game state:", error);
  setGameState(DEFAULT_GAME_STATE);
}
```

## Architecture

### Directory Structure
```
src/
├── components/          # React components
│   └── ui/             # shadcn/ui (read-only, auto-generated)
├── hooks/              # Custom React hooks (useGameState, useHoldToRepeat)
├── types/              # TypeScript type definitions (game.ts)
├── lib/                # Utilities (constants.ts, utils.ts)
├── pages/              # Route pages
├── __tests__/          # Unit tests
└── App.tsx, main.tsx   # Entry point
```

### Component Patterns
- **Custom components**: Use `const ComponentName = () => {}` (named exports)
- **React.memo**: Apply to frequently rendered components to prevent re-renders
- **Props drilling**: Minimize by grouping related props into objects
- **Callbacks**: Use `useCallback` to memoize event handlers
- **State**: Use `useState` for component state, `useGameState` for app-wide state

### Hooks
- All custom hooks in `/src/hooks/`
- Always use `use` prefix
- Return typed objects/functions
- Handle cleanup in `useEffect` return

**Example:**
```typescript
export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>(DEFAULT_GAME_STATE);
  
  useEffect(() => {
    // Cleanup: return () => {}
  }, []);
  
  return { gameState, updateGameState, resetGameState, isLoaded };
};
```

### Styling
- **Framework**: Tailwind CSS + shadcn/ui
- **Custom styles**: Minimize; use Tailwind classes
- **Dynamic classes**: Use `cn()` utility for conditional classes
- **Responsive**: Mobile-first approach with Tailwind breakpoints

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server
- **Tailwind CSS** - Styling
- **shadcn/ui** - Component library (Radix UI + Tailwind)
- **Zod** - Runtime validation
- **React Router** - Routing
- **Lucide React** - Icons

## Key Files Reference

- `src/types/game.ts` - GameState, Player types
- `src/lib/constants.ts` - PHASES, DEFAULT_GAME_STATE, LIFE_TOTAL_PRESETS
- `src/hooks/useGameState.ts` - Global state management + Zod validation
- `src/lib/utils.ts` - Utility functions (e.g., `cn()` for Tailwind)
- `vite.config.ts` - Vite config (GitHub Pages base path configured)
- `eslint.config.js` - ESLint rules

## CI/Linting

- **ESLint**: Configured for React, TypeScript, React Hooks
- **Rules**: 
  - ✅ React Hooks rules enforced
  - ⚠️ `react-refresh/only-export-components` (warn)
  - ❌ `@typescript-eslint/no-unused-vars` (disabled - use IDE hints)
- **strictNullChecks**: OFF in tsconfig (allows `null` without explicit checks)

## Before You Commit

```bash
npm run lint            # Fix any linting issues
npm run build           # Verify production build works
npm test                # Run all tests (ensure nothing breaks)
```

---

**Last Updated:** December 24, 2025
