# Tasks: StellarMap Web

## Phase 1: Infrastructure

- [x] 1.1 Initialize React + TypeScript + Vite project
- [x] 1.2 Install Three.js, @types/three
- [x] 1.3 Set up project structure (components/, services/, hooks/, stores/)
- [x] 1.4 Configure Vite for mobile builds
- [x] 1.5 Add API keys to environment (.env)

## Phase 2: Core 3D Engine

- [x] 2.1 Implement CelestialSphere component with Three.js
- [x] 2.2 Create star field with PointsMaterial
- [x] 2.3 Add camera controls (OrbitControls)
- [x] 2.4 Implement touch gesture handling
- [ ] 2.5 Add performance optimizations (frustum culling, LOD)

## Phase 3: Data Layer

- [ ] 3.1 Download and process HYG catalog (JSON, ≤2MB)
- [ ] 3.2 Create useStarCatalog hook
- [ ] 3.3 Implement RA/Dec → Alt/Az conversion
- [ ] 3.4 Create NASA API service client
- [ ] 3.5 Create Open Notify (ISS) service

## Phase 4: Features

- [x] 4.1 Implement geolocation service and hook
- [ ] 4.2 Implement DeviceOrientation AR mode
- [x] 4.3 Create search functionality
- [x] 4.4 Implement time travel component
- [x] 4.5 Build visibility filter panel
- [x] 4.6 Create constellation line renderer

## Phase 3: Data Layer

- [ ] 3.1 Download and process HYG catalog (JSON, ≤2MB)
- [ ] 3.2 Create useStarCatalog hook
- [ ] 3.3 Implement RA/Dec → Alt/Az conversion
- [ ] 3.4 Create NASA API service client
- [ ] 3.5 Create Open Notify (ISS) service

## Phase 4: Features

- [ ] 4.1 Implement geolocation service and hook
- [ ] 4.2 Implement DeviceOrientation AR mode
- [ ] 4.3 Create search functionality
- [ ] 4.4 Implement time travel component
- [ ] 4.5 Build visibility filter panel
- [ ] 4.6 Create constellation line renderer

## Phase 5: UI/UX

- [ ] 5.1 Build HUD overlay component
- [ ] 5.2 Implement Red Mode theme
- [ ] 5.3 Create responsive layouts
- [ ] 5.4 Add search bar and time picker
- [ ] 5.5 Polish mobile touch interactions

## Phase 6: Testing & Optimization

- [ ] 6.1 Unit tests for coordinate transformations
- [ ] 6.2 Performance profiling (60 FPS check)
- [ ] 6.3 Browser compatibility testing
- [ ] 6.4 Accessibility audit
- [ ] 6.5 Bundle size optimization

## Implementation Notes

- Start with Phase 1 (infrastructure)
- Use incremental builds per phase
- Verify 60 FPS before advancing
- Mobile testing from Phase 2 onwards