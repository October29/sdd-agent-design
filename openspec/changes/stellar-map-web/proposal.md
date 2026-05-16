# Proposal: StellarMap Web

## Overview

**Project Name**: StellarMap Web  
**Type**: Interactive astronomy visualization webapp  
**Status**: initiated

## Intent

Build an interactive web application that visualizes the night sky, constellations, and deep-space objects in real-time based on the user's geographic location and device orientation. Uses a hybrid data architecture with static star catalogs (HYG) and dynamic APIs (NASA, Open Notify).

## User Context

- **Who**: Amateur astronomers, stargazers, space enthusiasts
- **Task**: Visualizing celestial objects for observation planning
- **Environment**: Outdoor at night, mobile-first, low-light conditions

## Requirements Summary

| ID | Requirement |
|----|-------------|
| RF-01 | Geolocation Automatic (lat/long via Browser Geolocation API) |
| RF-02 | 3D Celestial Sphere Render (360° rotation, zoom) |
| RF-03 | AR Mode (DeviceOrientationEvent for device-tilt tracking) |
| RF-04 | Object Search (by name: "Orión", "Marte", "Sirio") |
| RF-05 | Time Travel (change date/time to see past/future sky) |
| RF-06 | Visibility Filters (constellation lines, labels, grids) |

## Non-Functional Requirements

- **Performance**: 60 FPS via WebGL (Three.js/Babylon.js)
- **UX**: "Red Mode" for dark adaptation
- **Responsiveness**: Mobile-first (Safari iOS, Chrome Android)
- **Data Size**: Compressed star catalog ≤ 2MB initial load

## API Keys Provided

- **NASA API Key**: `VB6nMx3XCvDlRBHhg4SGxPfraLZfpqIkojg7ctHh`
- **AstronomiAPI Application ID**: `f939e0b8-f9bd-4c27-80bf-3b05922b140c`

## Data Architecture

1. **Static Layer**: HYG catalog (JSON) - stars up to magnitude 6.5
2. **Dynamic Layer**:
   - NASA Open APIs (astronomical events)
   - Open Notify (ISS tracking)

## Technical Stack Recommendation

- **3D Engine**: Three.js or Babylon.js
- **Framework**: React + TypeScript (mobile-first)
- **State**: Zustand or similar lightweight state
- **Storage**: LocalStorage for user preferences (location, filters)
- **Build**: Vite for fast HMR

## Affected Components

- Geolocation service
- Celestial sphere renderer (WebGL)
- AR orientation handler
- Search engine
- Time controller
- Filter system
- HUD overlay

## Risks

- WebAR support varies across browsers (iOS Safari limitations)
- Large star catalog performance on low-end devices
- Orientation sensors require HTTPS

## Next Phase

Proceed to **sdd-spec** to write detailed specifications with scenarios.