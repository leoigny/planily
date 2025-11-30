# Planily

Family productivity app - your second brain for tasks, notes, shopping, and people.

## Tech Stack

- **Mobile:** React Native (Expo)
- **Web:** React + Vite (PWA)
- **Backend:** Supabase (PostgreSQL + Realtime + Auth)
- **State:** Zustand
- **i18n:** react-i18next (Russian, English)
- **Monitoring:** Sentry

## Quick Start

### Prerequisites

- Node.js 20+
- pnpm 9+

### Installation

```bash
# Install dependencies
pnpm install

# Generate Supabase types
pnpm db:types

# Run mobile app
pnpm dev:mobile

# Run web app
pnpm dev:web
```

## Project Structure

```
planily/
├── packages/
│   ├── mobile/          # React Native app
│   ├── web/             # Web PWA
│   ├── shared/          # Shared logic
│   ├── database/        # Supabase migrations
│   └── biome-config/    # Linter config
└── docs/                # Documentation
```

## Documentation

- [PRD](docs/planily_prd.md)
- [Architecture](docs/architecture/)
- [Implementation Tasks](docs/implementation-tasks.md)

## Development

```bash
pnpm typecheck  # Type check all packages
pnpm lint       # Lint all packages
pnpm lint:fix   # Fix linting issues
pnpm test       # Run all tests
```

## License

Private - Family use only
