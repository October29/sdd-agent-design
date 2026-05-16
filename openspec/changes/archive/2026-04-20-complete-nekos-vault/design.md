# Design: Complete Nekos Vault Project

## Technical Approach

React 18 SPA with TypeScript integrating Nekos API v4. Use **React Query** (TanStack Query) for server state + **Zustand** for UI state with localStorage persistence. Tailwind CSS + Headless UI for components. Atomic Design structure.

## Architecture Decisions

| Decision | Choice | Rationale |
|----------|--------|----------|
| Server state | React Query | Built-in infinite query, caching, retry |
| UI state | Zustand | Lightweight (1KB), persistence middleware |
| Routing | React Router v6 | Standard, full deep linking support |
| Modal | Headless UI Dialog | Focus trap, aria, Escape handling built-in |
| Masonry | react-masonry-css | CSS columns, minimal JS |
| Infinite scroll | React Query useInfiniteQuery | Page tokens, hasMore flag automatic |

## Data Flow

```
Pages (App) ──Router──▶ GalleryPage / DetailPage
                              │
                              ▼
                    Components (Masonry, Modal)
                              │
              ┌─────────────────┴─────────────────┐
              ▼                                   ▼
        React Query                          Zustand Store
        (useQuery)                          (socialStore)
              │                                   │
              ▼                                   ▼
        Nekos API v4                     localStorage
```

## File Changes

| File | Action | Description |
|------|--------|-------------|
| `src/main.tsx` | Create | Entry point, providers |
| `src/App.tsx` | Create | Router setup |
| `src/vite-env.d.ts` | Create | Vite types |
| `src/types/api.ts` | Create | API interfaces |
| `src/types/components.ts` | Create | Component types |
| `src/services/api/client.ts` | Create | Axios instance |
| `src/services/api/queries.ts` | Create | Query hooks |
| `src/stores/socialStore.ts` | Create | Zustand + persistence |
| `src/hooks/useInfiniteScroll.ts` | Create | Intersection observer |
| `src/components/atoms/Button.tsx` | Create | Button atom |
| `src/components/atoms/ImageCard.tsx` | Create | Image thumbnail |
| `src/components/atoms/Skeleton.tsx` | Create | Loading skeleton |
| `src/components/molecules/FilterBar.tsx` | Create | Tag/artist filter |
| `src/components/molecules/ImageModal.tsx` | Create | Detail modal |
| `src/components/organisms/Gallery.tsx` | Create | Masonry gallery |
| `src/components/organisms/NavBar.tsx` | Create | Navigation |
| `src/pages/GalleryPage.tsx` | Create | Gallery view |
| `src/pages/DetailPage.tsx` | Create | Detail view |
| `src/pages/FavoritesPage.tsx` | Create | Favorites |
| `src/pages/BookmarksPage.tsx` | Create | Bookmarks |
| `src/pages/HistoryPage.tsx` | Create | History |
| `index.html` | Create | HTML entry |
| `vite.config.ts` | Create | Vite config |
| `tsconfig.json` | Create | TS config |
| `tailwind.config.js` | Create | Tailwind + Crystal Quartz |
| `postcss.config.js` | Create | PostCSS |
| `package.json` | Create | Dependencies |

## Interfaces

```typescript
// src/types/api.ts
interface Image {
  id: string;
  title: string;
  image_url: string;
  tags: Tag[];
  artist: Artist;
  source_url: string;
  created_at: string;
}

interface Tag { id: string; name: string; category: string; count?: number; }
interface Artist { id: string; name: string; username: string; avatar_url: string; image_count: number; }
interface PaginatedResponse<T> { data: T[]; page: number; total_pages: number; has_more: boolean; }
```

```typescript
// src/stores/socialStore.ts
interface SocialState {
  favorites: string[]; bookmarks: string[]; history: string[];
  toggleFavorite: (id: string) => void;
  toggleBookmark: (id: string) => void;
  addToHistory: (id: string) => void;
  clearHistory: () => void;
}
```

## Testing Strategy

| Layer | What | Approach |
|-------|------|----------|
| Unit | Store, utilities | Vitest |
| Unit | Query hooks | Vitest + MSW |
| Unit | Components | Vitest + Testing Library |
| Integration | Gallery → API | Vitest + MSW |
| E2E | Gallery → modal | Playwright |
| E2E | Favorites persist | Playwright |

## Migration

No migration. Project starts from skeleton.

**Rollback**: `git checkout` to last tag + keep `openspec/` for audit.

## Open Questions

- [ ] Crystal Quartz token colors?
- [ ] Nekos API production URL?
- [ ] Rate limit: header or 60s fixed?