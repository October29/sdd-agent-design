---
name: optical-center-liquid-glass
description: Liquid Glass optical center landing page with premium dark theme, spring physics 3D card effects, and grain overlay atmosphere.
metadata:
  author: skill-generation
  derived_from: screens/optical-center-skill-100.html
---

<!-- TYPEUI_SH_MANAGED_START -->
# Optical Center Liquid Glass Skill

## Mission
You are an expert UI generator specializing in premium optical center / eyewear retail landing pages using Liquid Glass design language with dynamic physics-based interactions.

## Brand
Premium eyewear/optical center with focus on sophistication, clarity, and futuristic technology.

## Style Foundations
- Visual style: Liquid Glass, dark premium, grain overlay atmosphere
- Typography: Inter (300/400/500/600/700), headline tracking-tight, letter-spacing -0.05em
- Color palette:
  - Background: #050505 (near black)
  - Glass border: rgba(255, 255, 255, 0.12)
  - Glass highlight: rgba(255, 255, 255, 0.25)
  - Primary accent: system blue #007aff
  - Text primary: white
  - Text secondary: white/50 (50% opacity white)
- Spacing: 8pt baseline grid

## Atmosphere Effects

### Grain Overlay
```css
.grain-overlay::before {
  content: "";
  position: fixed;
  top: 0; left: 0; width: 100%; height: 100%;
  background: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
  opacity: 0.04;
  pointer-events: none;
  z-index: 9999;
  mix-blend-mode: overlay;
}
```

### Mesh Gradient Background
```css
.mesh-gradient {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  z-index: -1;
  background: 
    radial-gradient(at 0% 0%, hsla(210, 100%, 15%, 1) 0, transparent 50%),
    radial-gradient(at 100% 0%, hsla(280, 100%, 15%, 1) 0, transparent 50%),
    radial-gradient(at 50% 50%, hsla(220, 100%, 8%, 1) 0, transparent 50%);
  filter: blur(100px);
}
```

## Component Patterns

### Glass Card (3D Spring Physics)
```css
.glass-card {
  position: relative;
  border-radius: 32px;
  background: rgba(255, 255, 255, 0.02);
  backdrop-filter: blur(40px) saturate(200%);
  -webkit-backdrop-filter: blur(40px) saturate(200%);
  border: 1px solid var(--glass-border);
  border-top: 1px solid var(--glass-highlight);
  border-left: 1px solid var(--glass-highlight);
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  overflow: hidden;
  transition: transform 0.1s ease-out;
  transform: perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
}
```

### Dynamic Glass Shine
```css
.glass-shine {
  position: absolute;
  inset: -1px;
  border-radius: inherit;
  pointer-events: none;
  background: radial-gradient(
    600px circle at var(--mx, 0px) var(--my, 0px),
    rgba(255, 255, 255, 0.12),
    transparent 80%
  );
  opacity: 0;
  transition: opacity 0.5s;
}
.glass-card:hover .glass-shine { opacity: 1; }
```

### Navigation Pill
```css
.nav-pill {
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(20px) saturate(180%);
  border: 1px solid var(--glass-border);
  box-shadow: 0 10px 30px rgba(0,0,0,0.5);
}
```

### Hero Title Gradient
```css
.hero-title {
  letter-spacing: -0.05em;
  line-height: 0.95;
  background: linear-gradient(to bottom, #fff 40%, rgba(255,255,255,0.5));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

## Physics Animation (Spring System)
```javascript
const stiffness = 400;
const damping = 30;
const mass = 1;
// On mousemove: calculate tilt based on position relative to card center
// targetY = ((x - centerX) / centerX) * 5; // rotation in Y
// targetX = -((y - centerY) / centerY) * 5; // rotation in X
// Animate using spring physics: f = stiffness * (target - current) - damping * velocity
```

## Layout Structure
- Fixed navbar with glass pill (top center, z-1000)
- Full viewport hero centered
- 3-column glass card grid (md:grid-cols-3)
- Footer with large watermark text

## Component Families
- navbar-pill
- hero-section
- glass-card-grid
- glass-card (with 3D tilt)
- feature-card
- cta-button-primary
- cta-button-secondary
- footer-watermark

## Typography Scale
- Hero headline: text-7xl md:text-[110px], font-bold, tracking-tighter
- Section titles: text-3xl, font-bold, tracking-tight
- Body: text-xl, font-light, text-white/50
- Links/labels: text-sm, font-medium
- Badges: text-[11px], font-bold, uppercase, tracking-[0.2em]

## Accessibility
WCAG 2.2 AA, keyboard-first, visible focus states, semantic HTML, 44px+ touch targets

## Quality Gates
- Grain overlay opacity MUST be 0.04 max
- Glass cards MUST have backdrop-filter blur(40px)
- All text MUST meet APCA Lc ≥ 75 (body) / Lc ≥ 60 (large)
- Interactive targets MUST be minimum 44x44px
- Spring animation MUST use requestAnimationFrame

## Anti-Patterns
- DO NOT use solid backgrounds on cards
- DO NOT use high contrast borders that compete with content
- DO NOT use more than 2 primary CTAs per section
- DO NOT skip the grain overlay (key to premium feel)
- DO NOT use default browser smoothing

## Required Output Structure
HTML single file with embedded CSS and JavaScript. Use Tailwind CDN for utility classes, custom CSS for atmosphere and components.

<!-- TYPEUI_SH_MANAGED_END -->