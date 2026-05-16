# Design: Minimalist Refractive Glass Landing Page

## Technical Approach
Implementation of a WebGL-based landing page using **Three.js** and **Tailwind CSS**. The core of the design is a high-fidelity "Prisma" glass plate that distorts content layers below it. We will use `MeshPhysicalMaterial` for real-time transmission and refraction, driven by a `PointLight` that tracks mouse coordinates to provide interactive specular highlights.

## Architecture Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| **Rendering Engine** | Three.js (WebGL) | Required for true index-of-refraction (IOR) bending that CSS `blur` cannot achieve. |
| **Glass Type** | `MeshPhysicalMaterial` | Supports built-in `transmission`, `thickness`, and `ior` without custom shaders. |
| **Content Strategy** | Mixed Mode (3D + DOM) | Text and headers will be standard HTML/CSS for accessibility, with the 3D glass plane positioned between the viewer and the content. |
| **Optimization** | `transmissionResolution` | Reducing refraction buffer resolution preserves mobile performance without losing perceived glass quality. |

## Data Flow
Mouse movement triggers a `MouseMove` event → Updates `PointLight.position` → Three.js re-renders scene with updated refractive paths → Browser displays updated pixel distortion on the canvas.

## File Changes

| File | Action | Description |
|------|--------|-------------|
| `screens/refractive-glass.html` | Create | Main HTML file including Three.js logic and minimalist UI. |
| `docs/design-systems/refractive-glass.md` | Create | New design tokens for this specific aesthetic vault. |

## Interfaces / Contracts
```javascript
// Refraction Parameters (Tokens)
const GlassConfig = {
    transmission: 1.0,
    thickness: 2.0,
    ior: 1.5,
    roughness: 0.05,
    chromaticAberration: 0.02
};
```

## Testing Strategy
- **Visual Audit**: Manual check of "Refraction Intensity" vs `DESIGN.md` guidelines.
- **Accessibility**: Run `./scripts/check-a11y.sh` on the final HTML.
- **Performance**: Monitor FPS in dev tools (target: >55fps on desktop, >30fps on mobile).

## Open Questions
- [ ] Should the glass plane have a subtle "Newton's rings" or "interference" texture for added realism?
- [ ] Is `transmission` sufficient, or do we need a custom post-processing `RefractionPass` for deeper distortion?
