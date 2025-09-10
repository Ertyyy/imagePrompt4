# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

This is a Turbo monorepo using Bun as the package manager. Common commands:

### Core Development
- `bun install` - Install dependencies
- `bun run dev:web` - Run development server (excludes Stripe webhook listener)
- `bun run dev` - Run full development environment with all services
- `bun run build` - Build all packages and applications
- `bun run typecheck` - Run TypeScript type checking across all packages
- `bun run lint` - Run ESLint across all packages with manypkg validation
- `bun run lint:fix` - Fix linting issues automatically
- `bun run format` - Check code formatting with Prettier
- `bun run format:fix` - Fix code formatting issues

### Database Management
- `bun db:push` - Push Prisma schema to database (runs from packages/db/)
- Navigate to `packages/db/` for database operations
- Database uses Kysely as query builder with Prisma for schema management

### Other Commands
- `bun run clean` - Clean git-ignored files from node_modules
- `bun run clean:workspaces` - Clean all workspace build artifacts
- `bun run gen` - Run Turbo generators for scaffolding

## Architecture Overview

This is a Next.js 14 SaaS boilerplate built as a Turbo monorepo with the following structure:

### Applications (`apps/`)
- **`nextjs/`** - Main Next.js application with App Router
- **`auth-proxy/`** - Authentication proxy service

### Packages (`packages/`)
- **`api/`** - tRPC API layer with routers for auth, stripe, customers, etc.
- **`auth/`** - Authentication utilities (uses Clerk as default provider)
- **`db/`** - Database layer with Kysely + Prisma schema management
- **`stripe/`** - Stripe payment integration
- **`ui/`** - Shared UI components built with shadcn/ui
- **`common/`** - Shared utilities and types

### Tooling (`tooling/`)
- **`eslint-config/`** - Shared ESLint configurations
- **`prettier-config/`** - Shared Prettier configuration
- **`tailwind-config/`** - Shared Tailwind CSS configuration
- **`typescript-config/`** - Shared TypeScript configurations

## Technology Stack

- **Frontend**: Next.js 14 (App Router), React 18, Tailwind CSS, shadcn/ui, Framer Motion
- **Backend**: tRPC, Kysely (query builder), Prisma (schema)
- **Auth**: Clerk (default), supports NextAuth.js (feature branch)
- **Payments**: Stripe integration
- **Database**: PostgreSQL (configured for Vercel Postgres)
- **State**: Zustand for client-side state management
- **Styling**: Tailwind CSS with custom design system
- **Monorepo**: Turbo with Bun package manager

## Key Configuration Files

- **Environment Setup**: Copy `.env.example` to `.env.local` and configure required variables
- **Database**: Requires `POSTGRES_URL` environment variable
- **Admin Access**: Set `ADMIN_EMAIL` for admin dashboard access at `/admin/dashboard`
- **Package Manager**: Uses Bun - all commands should use `bun` instead of `npm`

## Development Workflow

1. **Setup**: `cp .env.example .env.local` and configure environment variables
2. **Database**: Ensure PostgreSQL is running and `POSTGRES_URL` is set
3. **Install**: `bun install` to install all dependencies
4. **Database Push**: `bun db:push` to push schema to database
5. **Development**: `bun run dev:web` for main development or `bun run dev` for full stack

## Important Notes

- Uses workspace protocol (`workspace:*`) for internal package dependencies
- Authentication default is Clerk (NextAuth.js available in feature branch)
- Admin dashboard requires explicit email configuration in environment variables
- All database operations should be done through the `packages/db` package
- tRPC routes are defined in `packages/api/src/router/`
- UI components follow shadcn/ui patterns and are located in `packages/ui`
- Internationalization (i18n) is configured and supported
- Contentlayer is used for MDX content processing