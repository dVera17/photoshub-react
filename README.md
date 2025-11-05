# PhotosHub

PhotosHub is a React frontend for browsing and managing photos. The app includes user authentication, photo search/explore UI, a dashboard, and favorites handling. It obtains photos via an Unsplash-related service and stores/authenticates users using a Firebase configuration present in the codebase.

## What it does (high level)

- User authentication (login / register / logout) via the project's auth context and hooks.
- Browse and search photos (components and an Unsplash service handle fetching and rendering).
- Dashboard and protected routes for authenticated users.
- Favorites and basic user menu UI (header shows user email and logout).
- UI built with React components and utility CSS classes (Tailwind-style classes appear in the code).

## Key parts (where to look)

- Auth: src/contexts/, src/hooks/useAuth.ts, src/schemas/authSchema.ts
- Photos: src/services/unsplashService.ts, src/components/ImageGrid.tsx, src/components/ImageCard.tsx
- Routing & layout: src/routes/AppRouter.tsx, src/routes/ProtectedRoute.tsx, src/layouts/
- Firebase config: src/config/firebase.ts
- Main UI: src/components/Header.tsx, src/components/SearchBar.tsx, src/components/Sidebar.tsx
