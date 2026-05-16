# Design: StellarMap Web

## Project Overview

**Name**: StellarMap Web  
**Type**: Interactive 3D astronomy visualization  
**Stack**: React + TypeScript, Three.js, Vite

## Architecture

### Component Structure

```
src/
├── components/
│   ├── CelestialSphere.tsx      # Main 3D WebGL renderer
│   ├── StarField.tsx            # Point cloud for stars
│   │   ├── useStarData.ts       # HYG catalog loading
│   │   └── useCoordinates.ts   # RA/Dec → Alt/Az conversion
│   ├── ConstellationLines.tsx   # Line rendering
│   ├── PlanetSprites.tsx         # Dynamic planet textures
│   ├── HUD.tsx                  # Overlay with info
│   ├── SearchBar.tsx             # Object search input
│   ├── TimePicker.tsx           # Date/time selector
│   └── FilterPanel.tsx          # Visibility toggles
├── services/
│   ├── geolocation.ts           # Browser Geolocation API
│   ├── orientation.ts           # DeviceOrientationEvent
│   ├── astronomy.ts            # Coordinate calculations
│   └── nasaApi.ts               # NASA Open APIs client
├── hooks/
│   ├── useGeolocation.ts
│   ├── useDeviceOrientation.ts
│   └── useStarCatalog.ts
└── stores/
    └── useSkyStore.ts           # Zustand state
```

### Data Architecture

| Layer | Source | Format |
|-------|--------|--------|
| Static | HYG Catalog | JSON (compressed, ≤2MB) |
| Dynamic | NASA Open APIs | JSON |
| Dynamic | Open Notify | JSON |

## UI/UX Design

### Visual Design (Default Mode)

- **Background**: Deep navy (#0a0e1a) to black gradient
- **Primary**: Electric blue (#4fc3f7)
- **Accent**: Gold (#ffd54f) for bright stars
- **Text**: White (#ffffff) on dark

### Visual Design (Red Mode)

- **Background**: Pure black (#000000)
- **Primary**: Deep red (#8b0000)
- **Accent**: Bright red (#ff0000)
- **Text**: Red (#ff0000) on black

### HUD Layout

```
┌─────────────────────────────────────┐
│ [≡] StellarMap        [🔴] [⚙️]    │ ← Top bar
├─────────────────────────────────────┤
│                                     │
│                                     │
│         [3D CELESTIAL SPHERE]         │
│                                     │
│                                     │
├─────────────────────────────────────┤
│ AZ: 125° | ALT: 45° | mag: -1.46    │ ← Info bar
├─────────────────────────────────────┤
│ [🔍 Search] [📅 Time] [👁 AR]       │ ← Bottom controls
└─────────────────────────────────────┘
```

### Responsive Breakpoints

| Breakpoint | Width | Adjustments |
|------------|-------|-------------|
| Mobile | < 768px | Stack controls, larger touch targets |
| Tablet | 768-1024px | Side panel filters |
| Desktop | > 1024px | Full HUD, keyboard shortcuts |

### Interaction Design

| Gesture | Action |
|---------|--------|
| Drag | Rotate camera |
| Pinch | Zoom in/out |
| Double-tap | Reset view |
| Long-press | Show object info |

## Technical Implementation

### Coordinate Transformation Pipeline

```
Equatorial (RA/Dec)
    ↓
Precession correction (J2000 → epoch)
    ↓
Proper motion application
    ↓
Nutation + Aberration
    ↓
Hour Angle calculation
    ↓
Horizontal (Alt/Az)
    ↓
Project to WebGL camera
```

### WebGL Rendering

- Use `THREE.Points` with custom shader for star rendering
- Star colors based on spectral type (OBAFGKM)
- Point sizes: log scale of magnitude
- Use frustum culling for performance

### API Integration

```typescript
// NASA API
const NASA_API_KEY = 'VB6nMx3XCvDlRBHhg4SGxPfraLZfpqIkojg7ctHh';
const nasarApi = axios.create({
  baseURL: 'https://api.nasa.gov'
});

// Open Notify (ISS)
const issApi = axios.create({
  baseURL: 'http://api.open-notify.org'
});
```

## Performance Targets

| Metric | Target |
|--------|--------|
| Initial load | < 3s on 4G |
| FPS | 60 FPS constant |
| Memory | < 150MB |
| Bundle size | < 500KB (code) + 2MB (data) |

## Accessibility

- Screen reader support for HUD info
- High contrast mode (Red Mode doubles as accessibility)
- Minimum touch targets: 44x44px
- Keyboard navigation for desktop

## Testing Strategy

- Unit: Coordinate transformations, API clients
- Integration: Geolocation, orientation sensors
- E2E: Full user flows on mobile emulators

## Next Phase

Proceed to **sdd-tasks** to break implementation into tasks.