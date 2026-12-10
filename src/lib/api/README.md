# API client

Server-side code that calls `travel-management-api`.

- `generated/` will hold the TypeScript client generated from the API's OpenAPI document (`pnpm api:generate`). Generated files are committed and never edited by hand.
- The browser never calls the API directly: requests go through server components, server actions or route handlers (Backend-for-Frontend). See [ADR-0005](https://github.com/Adheeshadeshan/travel-management-api/blob/main/docs/adr/0005-web-bff-auth.md).
