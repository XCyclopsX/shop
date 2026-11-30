# Shop — Electronics Store

A full-stack e-commerce store for electronics (phones, laptops, headphones, accessories), built as a monorepo with a Next.js storefront and a NestJS API.

> 🚧 **Work in progress.** See [Status](#status) below.

## Tech stack

| Layer    | Tech                                                          |
| -------- | ------------------------------------------------------------- |
| Frontend | Next.js (App Router), TypeScript, Tailwind CSS, Redux Toolkit |
| Backend  | Node.js, NestJS, Prisma, Zod                                  |
| Data     | PostgreSQL, Redis                                             |
| Tooling  | pnpm workspaces, Turborepo, Docker, Prettier                  |

## Project structure

```
shop/
├── apps/
│   ├── web/        # Next.js storefront + admin (coming soon)
│   └── api/        # NestJS REST API (coming soon)
├── packages/
│   └── shared/     # Zod schemas + TypeScript types shared by web and api
├── docker-compose.yml  # Local PostgreSQL + Redis
└── turbo.json          # Task pipeline (build, dev, lint, typecheck)
```

## Getting started

### Prerequisites

- Node.js 24+
- pnpm 12+
- Docker Desktop

### Setup

```bash
git clone https://github.com/XCyclopsX/shop.git
cd shop
pnpm install
cp .env.example .env
docker compose up -d
pnpm build
```

## Scripts

| Command             | Description                        |
| ------------------- | ---------------------------------- |
| `pnpm build`        | Build all packages (via Turborepo) |
| `pnpm dev`          | Run all apps in dev mode           |
| `pnpm typecheck`    | Type-check all packages            |
| `pnpm format`       | Format all files with Prettier     |
| `pnpm format:check` | Check formatting (used in CI)      |

## Status

- [x] Monorepo setup (pnpm + Turborepo)
- [x] Local infrastructure (PostgreSQL + Redis via Docker)
- [x] Shared validation schemas (Zod)
- [ ] REST API (NestJS + Prisma)
- [ ] Storefront (Next.js)
- [ ] Cart, auth, checkout (Stripe)
- [ ] Admin dashboard
- [ ] Deployment
