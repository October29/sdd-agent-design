# Proposal: Complete Nekos Vault Project

## Intent

Complete the **nekos-vault** project from skeleton state to fully functional SPA. Currently only SDD configuration exists with no source code. Build a neko image gallery with social features using React and Nekos API v4.

## Scope

### In Scope
- Gallery with Masonry layout for image display
- Infinity scroll pagination
- Modal for image details (fullsize, metadata, artist info)
- Tag system with filtering (category, artist, rating)
- Artist integration profiles
- Social features: favorites, bookmarks, history (localStorage)
- Gallery view / Detail view navigation

### Out of Scope
- User authentication system
- Server-side backend (localStorage only)
- Real-time collaborative features
- Offline capability

## Approach

Build a **React SPA** with TypeScript. Use Tailwind CSS + Headless UI/Radix UI for components. Integrate Nekos API v4 for image data. Use Crystal Quartz design system tokens. Implement state management with React Context + localStorage persistence.

Architecture: Atomic Design (atoms → molecules → organisms → templates → pages)

## Affected Areas

| Area | Impact | Description |
|------|--------|-------------|
| `src/components/` | New | Atomic UI components |
| `src/pages/` | New | Gallery, Detail pages |
| `src/hooks/` | New | Custom hooks (useGallery, useInfiniteScroll) |
| `src/services/` | New | API client (Axios, Nekos API) |
| `src/context/` | New | State management |
| `src/types/` | New | TypeScript interfaces |

## Risks

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| API rate limits | Medium | Implement request throttling, cache responses |
| API downtime | Medium | Graceful error states, retry logic |
| Performance with large galleries | Medium | Virtual scrolling, image optimization |

## Rollback Plan

1. Keep the original `openspec/` config folder untouched
2. Use git tags to mark deployment checkpoints
3. If critical: revert to skeleton state (remove src/, keep config)
4. Rollback via `git checkout` to last working commit

## Dependencies

- **External**: Nekos API v4 (rate-limited, may change)
- **npm**: react, typescript, axios, tailwindcss, @headlessui/react, @radix-ui/react

## Success Criteria

- [ ] Gallery loads and displays images (Masonry layout)
- [ ] Infinity scroll fetches additional pages
- [ ] Image modal shows full details
- [ ] Tags filter images correctly
- [ ] Favorites persist across sessions (localStorage)
- [ ] Design matches Crystal Quartz tokens
- [ ] No critical console errors