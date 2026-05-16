# Tasks: Complete Nekos Vault Project

## Phase 1: Foundation (Configuration & Types)

- [x] 1.1 Create `package.json` with React 18, TypeScript, Vite, React Query, Zustand, Tailwind, Headless UI, Radix UI, Vitest, MSW, Playwright deps
- [x] 1.2 Create `tsconfig.json` with React/JSX, baseUrl paths for src/
- [x] 1.3 Create `vite.config.ts` with React plugin, path aliases
- [x] 1.4 Create `postcss.config.js` with Tailwind, Autoprefixer
- [x] 1.5 Create `tailwind.config.js` with Crystal Quartz design tokens (colors, spacing, typography)
- [x] 1.6 Create `index.html` with root div, Vite script module
- [x] 1.7 Create `src/vite-env.d.ts` with Vite client types
- [x] 1.8 Create `src/types/api.ts` with Image, Tag, Artist, PaginatedResponse interfaces
- [x] 1.9 Create `src/types/components.ts` with GalleryProps, ModalProps, FilterProps types

## Phase 2: Core Implementation (API & Store & Atoms)

- [ ] 2.1 Create `src/services/api/client.ts` with Axios instance, baseURL config
- [x] 2.2 Create React Query hooks: useImages (infinite scroll), useImageDetail, useTags, useArtists
- [x] 2.3 Create Zustand stores: useGalleryStore (UI state), useSocialStore (social features)
- [x] 2.4 Create `src/components/atoms/Button.tsx` with variants (primary, secondary, ghost)
- [x] 2.5 Create `src/components/atoms/ImageCard.tsx` with thumbnail, aspect ratio, favorite/bookmark buttons
- [x] 2.6 Create `src/components/atoms/Skeleton.tsx` with pulse animation for loading states

## Phase 3: Features (Hooks & Molecules & Organisms)

- [ ] 3.1 Create `src/hooks/useInfiniteScroll.ts` with IntersectionObserver, trigger at 80% scroll
- [ ] 3.2 Create `src/components/molecules/FilterBar.tsx` with tag selector, artist selector, clear filters button
- [ ] 3.3 Create `src/components/molecules/ImageModal.tsx` with Headless UI Dialog, full image, metadata, nav arrows
- [ ] 3.4 Create `src/components/organisms/Gallery.tsx` with react-masonry-css, responsive columns (1/2/3+)
- [ ] 3.5 Create `src/components/organisms/NavBar.tsx` with Gallery, Favorites, Bookmarks, History links

## Phase 4: Integration (Pages & Routing)

- [ ] 4.1 Create `src/pages/GalleryPage.tsx` with Gallery, FilterBar, infinite scroll integration
- [ ] 4.2 Create `src/pages/DetailPage.tsx` with full image, artist info, tags, source URL
- [ ] 4.3 Create `src/pages/FavoritesPage.tsx` with favorites from store, Masonry layout
- [ ] 4.4 Create `src/pages/BookmarksPage.tsx` with bookmarks from store, Masonry layout
- [ ] 4.5 Create `src/pages/HistoryPage.tsx` with history (reverse order), Masonry layout
- [ ] 4.6 Update `src/App.tsx` with React Router v6 routes (/, /gallery, /image/:id, /favorites, /bookmarks, /history)

## Phase 5: Testing (Unit & Integration & E2E)

- [ ] 5.1 Configure Vitest in `vite.config.ts` with test environment, coverage
- [ ] 5.2 Setup MSW handlers in `src/mocks/handlers.ts` for /images, /images/:id, /tags, /artists
- [ ] 5.3 Write unit tests for `src/stores/socialStore.ts` (add/remove favorites, bookmarks, history limit)
- [ ] 5.4 Write unit tests for `src/services/api/queries.ts` with MSW (infinite query, pagination)
- [ ] 5.5 Write component tests for ImageCard, Gallery, FilterBar with Vitest + Testing Library
- [ ] 5.6 Write E2E tests with Playwright (gallery load, infinite scroll, modal open/close)
- [ ] 5.7 Write E2E tests for favorites persistence across sessions

## Phase 6: Polish (A11y & Design Tokens)

- [ ] 6.1 Run A11y audit on all components (keyboard nav, focus traps, aria labels)
- [ ] 6.2 Verify Crystal Quartz colors/typography in tailwind.config.js match design
- [ ] 6.3 Add aria-live regions for loading/error states
- [ ] 6.4 Test rate limit handling (429 response, retry logic)

## Implementation Order

1. Phase 1 first (types & config) - all other code depends on types
2. Phase 2 second (API client, store, atoms) - UI components consume these
3. Phase 3 third (features) - molecules build on atoms, organisms build on molecules
4. Phase 4 fourth (pages) - final integration point
5. Phase 5 fifth (testing) - verify all phases work together
6. Phase 6 last (polish) - final refinements after tests pass

## Next Step

Ready for sdd-apply to implement Phase 1 (Foundation).