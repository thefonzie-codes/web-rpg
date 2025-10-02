# RPG MVP

# Multiplayer RPG - MVP Requirements

## Core Features

### Player Movement
- Top-down 2D view
- WASD or arrow key controls
- Smooth movement across a tile-based or free-form map
- Other players' positions sync in real-time

### Multiplayer
- WebSocket-based real-time connection
- Players can see each other moving on the map
- Basic lobby/room system (players join the same game instance)
- Handle player connect/disconnect gracefully

### Combat System
- Basic attack mechanism (click enemy or hotkey)
- Health points (HP) for players
- Simple damage calculation
- Death/respawn mechanics

### World
- Single map/zone to start
- Basic collision detection (walls, obstacles)
- 2-5 enemy types with simple AI (patrol or chase player)

### Character Progression
- Basic stats (HP, Attack, Speed)
- Simple leveling system (gain XP from defeating enemies)
- Level up increases stats

### UI Elements
- Health bar
- Player name display
- Current level indicator
- Mini chat for player communication (optional but nice to have)

## Tech Stack
- **Frontend:** React + Canvas
- **Backend:** Go with WebSocket server
- **Protocol:** WebSocket for real-time communication
- **State Management:** Server-authoritative (server validates all actions)

## Out of Scope for MVP
- Inventory system
- Equipment/items
- Multiple zones/maps
- Quests
- Skills/abilities beyond basic attack
- Persistent database (can use in-memory for MVP)
- Account system/authentication

## Success Criteria
- 2+ players can join the same game
- Players can see each other move in real-time
- Players can attack and defeat enemies
- Players gain XP and level up
- Game state stays synced across clients

============================================= VITE default README =====================================

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is currently not compatible with SWC. See [this issue](https://github.com/vitejs/vite-plugin-react/issues/428) for tracking the progress.

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
