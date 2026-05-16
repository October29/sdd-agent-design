# Specifications: StellarMap Web

## Functional Requirements

### RF-01: Geolocalización Automática

**Scenario: User grants location permission**
- GIVEN a user visiting the app for the first time
- WHEN the browser prompts for location permission
- AND the user grants permission
- THEN the app MUST detect latitude and longitude via Geolocation API
- AND adjust the horizon local to show visible stars from user's position

**Scenario: User denies location permission**
- GIVEN a user who denies location permission
- THEN the app MUST allow manual coordinate input
- AND provide a map picker for location selection

### RF-02: Renderizado 3D de Esfera Celeste

**Scenario: Initial sky view**
- GIVEN a user with valid coordinates
- WHEN the app loads
- THEN render a celestial sphere with user at center
- AND display stars up to magnitude 6.5
- AND allow 360° rotation via drag/swipe
- AND allow zoom via pinch/scroll

**Scenario: Star classification colors**
- GIVEN a star with known spectral classification
- THEN render the star with color corresponding to temperature
- AND vary point size based on magnitude

### RF-03: Modo de Realidad Aumentada (Web AR)

**Scenario: AR orientation tracking**
- GIVEN a mobile device with orientation sensors
- WHEN AR mode is enabled
- THEN the celestial sphere MUST rotate based on DeviceOrientationEvent
- AND match the device's physical orientation in real-time

**Requirements:**
- Support alpha (compass), beta (tilt), gamma (rotation)
- Calibration option for sensor offset
- Fallback to touch controls if sensors unavailable

### RF-04: Buscador de Objetos

**Scenario: Search by name**
- GIVEN a user enters "Orión" or "Marte" or "Sirio"
- WHEN they tap the search button
- THEN the app MUST center the camera on the object
- AND display object info in HUD (magnitude, constellation, type)

**Data Sources:**
- Local star catalog for star names
- NASA API for planets
- Constellation mappings for asterisms

### RF-05: Línea de Tiempo (Time Travel)

**Scenario: Time navigation**
- GIVEN a user selects a past or future date/time
- WHEN they confirm the selection
- THEN recalculate star positions usingastronomical algorithms
- AND render the sky as it would appear at that time

**Requirements:**
- Support range: 1900-2100 years
- Preserve current location
- Show Julian Date in HUD

### RF-06: Filtros de Visibilidad

**Scenario: Toggle constellation lines**
- GIVEN a user toggles "Show Constellation Lines"
- THEN display lines connecting stars in each constellation

**Scenario: Toggle labels**
- GIVEN a user toggles labels
- THEN show/hide star names, constellation names
- AND show/hide planet names

**Scenario: Toggle coordinate grid**
- GIVEN a user toggles coordinate grid
- THEN display Altitude/Azimuth or RA/Dec grid overlay

## Non-Functional Requirements

### Performance

- **MUST** maintain 60 FPS during camera rotation
- **MUST** load star catalog in under 3 seconds on 4G
- **MUST** use WebGL for all rendering

### UX - Red Mode

- **MUST** provide a "Red Mode" toggle
- **MUST** in Red Mode, show all UI in red (#FF0000) on black
- **MUST** preserve dark adaptation during observation

### Data Size

- **MUST** keep initial bundle under 2MB (compressed star catalog)
- **SHOULD** lazy-load additional star data on demand

### Responsiveness

- **MUST** work on mobile browsers (iOS Safari, Chrome Android)
- **MUST** support touch gestures (pinch-zoom, swipe-rotate)
- **MUST** adaptive layout for portrait/landscape

## HUD Requirements

- Display Azimut (Az) and Altitud (Alt) of selected object
- Display Magnitud (mag) of selected star
- Display current UTC time and Julian Date
- Red-on-black theme option

## API Integration

### NASA Open APIs

- Endpoint: `https://api.nasa.gov/`
- API Key: `VB6nMx3XCvDlRBHhg4SGxPfraLZfpqIkojg7ctHh`
- Use for: Astronomical events of the day

### Open Notify (ISS)

- Endpoint: `http://api.open-notify.org/iss-now.json`
- Use for: Real-time ISS position tracking

## Data Flow

```
INPUT:
  - GPS coordinates (lat, long)
  - UTC time
  - Device orientation (alpha, beta, gamma)

PROCESS:
  - Convert RA/Dec (equatorial) to Alt/Az (horizontal)
  - Apply precession and nutation
  - Apply proper motion for stars
  - Transform to WebGL coordinates

OUTPUT:
  - WebGL point rendering
  - HUD overlay data
```

## Acceptance Criteria

1. App loads within 3 seconds on 4G connection
2. Geolocation prompt appears on first visit
3. Celestial sphere renders with ≥1000 visible stars
4. Camera rotates smoothly at 60 FPS
5. Search finds at least: Orion, Mars, Sirius, Venus, Jupiter
6. Time Travel shows correct star positions for any date 2000-2100
7. Red Mode displays all UI in red on black
8. Touch controls work on mobile (pinch-zoom, drag-rotate)