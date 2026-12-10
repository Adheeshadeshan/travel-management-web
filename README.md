# Travel Management Web

Staff and admin web portal for the Travel Management Platform.

Part of the **Travel Management Platform**, a multi-tenant SaaS that helps travel agencies manage customers, travel packages, bookings, travel documents and payments.

> **Status:** Phase 2 – Development environment setup.

## Audience

Agency staff (Owner, Admin, Manager, Agent, Accountant) and the platform admin.

## Tech stack

- Next.js (App Router) + TypeScript (strict)
- Tailwind CSS + shadcn/ui
- TanStack Query, react-hook-form + zod
- Backend-for-Frontend auth with httpOnly cookies
- Vitest + Testing Library, Playwright

## Platform repositories

| Repository                                                                             | Description                                             |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| [travel-management-api](https://github.com/Adheeshadeshan/travel-management-api)       | ASP.NET Core Web API: business logic, auth, data access |
| [travel-management-web](https://github.com/Adheeshadeshan/travel-management-web)       | Next.js staff/admin portal                              |
| [travel-management-mobile](https://github.com/Adheeshadeshan/travel-management-mobile) | React Native (Expo) customer app                        |

## Architecture and documentation

The platform's architecture docs live in the API repository:

- [Architecture overview](https://github.com/Adheeshadeshan/travel-management-api/blob/main/docs/architecture.md)
- [API conventions](https://github.com/Adheeshadeshan/travel-management-api/blob/main/docs/api-conventions.md)
- [Database schema](https://github.com/Adheeshadeshan/travel-management-api/blob/main/docs/database.md)
- [Architecture Decision Records](https://github.com/Adheeshadeshan/travel-management-api/blob/main/docs/adr/README.md)

This app talks to the API only through its REST endpoints, using a TypeScript client generated from the API's OpenAPI document.

## Getting started

### Prerequisites

| Tool    | Version                     |
| ------- | --------------------------- |
| Node.js | 24.15+ (LTS)                |
| pnpm    | 12+ (`npm install -g pnpm`) |

### Setup

```bash
git clone https://github.com/Adheeshadeshan/travel-management-web.git
cd travel-management-web
pnpm install
cp .env.example .env.local   # then adjust values if needed
pnpm dev                     # http://localhost:3000
```

### Environment variables

| Variable       | Required | Description                                                                                                                                   |
| -------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `API_BASE_URL` | Yes      | Base URL of [travel-management-api](https://github.com/Adheeshadeshan/travel-management-api). Server-side only; never exposed to the browser. |

Variables are validated at startup in [`src/lib/env.ts`](src/lib/env.ts). Real values go in `.env.local`, which is git-ignored.

### Scripts

| Command                                  | Description                                          |
| ---------------------------------------- | ---------------------------------------------------- |
| `pnpm dev`                               | Start the development server                         |
| `pnpm build` / `pnpm start`              | Production build / serve it                          |
| `pnpm lint`                              | ESLint                                               |
| `pnpm typecheck`                         | Generate route types and run the TypeScript compiler |
| `pnpm test`                              | Run unit and component tests (Vitest)                |
| `pnpm test:watch` / `pnpm test:coverage` | Tests in watch mode / with coverage                  |
| `pnpm format` / `pnpm format:check`      | Prettier                                             |

### Project structure

```
src/
├── app/              Routes (App Router), layouts, pages
├── components/ui/    shadcn/ui primitives
├── features/         One folder per business module
└── lib/              Shared utilities, env validation, API client
```

## Project management

Work is planned and tracked in Linear. Every branch and pull request references a Linear issue, for example `feature/cha-13-scaffold-web`.
