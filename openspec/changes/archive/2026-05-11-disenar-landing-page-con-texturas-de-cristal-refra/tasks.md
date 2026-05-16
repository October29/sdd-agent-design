# Tasks: Minimalist Refractive Glass Landing Page

## Phase 1: Foundation & Setup
- [x] 1.1 Create `screens/refractive-glass.html` with basic HTML5 structure and CDN imports (Three.js, Tailwind).
- [x] 1.2 Define CSS custom properties for mesh gradient background and minimalist typography in `refractive-glass.html`.
- [x] 1.3 Initialize Three.js scene: camera, renderer (with alpha: true), and basic orbit controls for debugging.

## Phase 2: Core Refraction Implementation
- [x] 2.1 Set up `EnvironmentMap` using a generated gradient texture to drive reflections and transmission.
- [x] 2.2 Create the "Prisma" glass geometry (centered plane or torus) using `MeshPhysicalMaterial`.
- [x] 2.3 Configure material properties: `transmission: 1.0`, `thickness: 2.0`, `ior: 1.5`, `roughness: 0.05`.
- [x] 2.4 Implement mouse light tracking: link a `PointLight` position to mouse `x,y` normalized coordinates.

## Phase 3: UI & Content Wiring
- [x] 3.1 Implement the `ContentLayer` (DOM) with minimalist copy and Geist-inspired typography.
- [x] 3.2 Position the Three.js canvas as a fixed overlay or background that interacts with the content.
- [x] 3.3 Add smooth entrance animations using CSS transitions or GSAP (if needed) for the glass artifact.

## Phase 4: Verification & Polish
- [x] 4.1 Verify refraction distortion against background mesh gradient (Visual Test).
- [x] 4.2 Run `./scripts/check-a11y.sh` on `screens/refractive-glass.html`.
- [x] 4.3 Optimize performance: set `transmissionResolution` and check FPS on window resize.
- [x] 4.4 Final cleanup: remove debugging orbit controls and console logs.
