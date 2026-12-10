# Features

One folder per business module (for example `bookings/`, `customers/`), each containing:

```
bookings/
├── components/   UI components used only by this feature
├── hooks/        TanStack Query hooks and other feature hooks
├── api/          Calls to the API for this feature
├── schemas/      zod schemas for forms
└── types.ts
```

Shared, feature-independent UI lives in `src/components/`. See the platform [architecture overview](https://github.com/Adheeshadeshan/travel-management-api/blob/main/docs/architecture.md).
