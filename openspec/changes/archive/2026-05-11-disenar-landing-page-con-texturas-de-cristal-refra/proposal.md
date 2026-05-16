# Proposal: Minimalist Refractive Glass Landing Page

## Intent
Create a high-fidelity, minimalist landing page that demonstrates "true" glass refraction and light transmission using WebGL (Three.js). This addresses the user's desire for physical light behavior (refraction) and interactivity (mouse response) beyond standard CSS blur effects.

## Scope

### In Scope
- Single-page minimalist landing page.
- Central 3D glass artifact (sphere or torus) with realistic `ior` and `transmission`.
- Dynamic light source reacting to mouse movement.
- Modern typography (Inter/Geist) following `DESIGN.md`.
- Responsive layout using Tailwind CSS.

### Out of Scope
- Multi-page navigation.
- Complex 3D scene with multiple objects.
- Backend integration or data persistence.

## Approach
Implement a Three.js scene using `MeshPhysicalMaterial`. The material will use `transmission: 1.0` and `thickness: 2.0` to simulate solid glass. A `PointLight` will track the mouse position to create shifting refractive highlights. The background will use a high-contrast mesh gradient to make the refraction clearly visible.

## Affected Areas

| Area | Impact | Description |
|------|--------|-------------|
| `screens/refractive-glass.html` | New | Main entry point for the landing page. |
| `docs/design-systems/` | New | Specific design tokens for "Refractive Glass" project. |

## Risks

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| GPU Performance | Medium | Use `transmissionResolution` to downscale refraction buffer. |
| CDN Dependency | Low | Use reliable CDNs for Three.js and Tailwind. |

## Rollback Plan
Delete `screens/refractive-glass.html` and revert any modifications to `DESIGN.md`.

## Dependencies
- Three.js (via CDN)
- Tailwind CSS (via CDN)
- Google Fonts (Inter)

## Success Criteria
- [ ] Refraction is clearly visible (distorts the background mesh).
- [ ] Highlights and refraction shift smoothly with mouse movement.
- [ ] Page passes accessibility audit (contrast Lc ≥ 75).
