# Technical Design: Ensayo Dashboard

## Architecture

```
Single HTML File
├── Tailwind CSS (CDN)
├── Google Fonts (Inter, Jost)
├── Lucide Icons
└── Inline JavaScript
```

## File Structure

```
screens/
└── ensayo-dashboard.html    # Archivo principal
```

## Implementation Details

### 1. Layout Structure

| Section | Implementation |
|---------|----------------|
| Sidebar | Fixed left, 280px width, dark bg (#0D0D0D) |
| Main Content | Margin-left 280px, padding 30px |
| Header | Flexbox, search + notifications + profile |
| Stats Grid | 3 columns, gap 20px |
| Chart | SVG inline, 740x340px |
| Crypto Cards | Vertical stack, 4 items |

### 2. Color Mapping (Figma → Tailwind)

| Figma | Tailwind Class/Value |
|-------|---------------------|
| #0D0D0D | bg-[#0D0D0D] |
| #1A1A2E | bg-gradient-to-br from-[#0D0D0D] to-[#1A1A2E] |
| #1E1E2E | bg-[#1E1E2E] |
| #06B6D4 | text-cyan-500 / cyan-500 |
| #22C55E | text-green-500 / #22C55E |
| #EF4444 | text-red-500 / #EF4444 |
| #FFFFFF | text-white |
| #9CA3AF | text-gray-400 |

### 3. Typography

```html
<!-- Logo -->
font-family: 'Jost', sans-serif
font-weight: 700
font-size: 22px

<!-- Navigation -->
font-family: 'Inter', sans-serif
font-weight: 400/500
font-size: 14px

<!-- Headings -->
font-family: 'Jost', sans-serif
font-weight: 700
font-size: 48-72px

<!-- Body -->
font-family: 'Inter', sans-serif
font-weight: 400
font-size: 14-16px
```

### 4. Components

#### Sidebar
- Logo: Circle icon + "CryptoVault" text
- Nav items: Icon + label, hover states
- Active item: cyan background tint
- Settings at bottom

#### Stats Cards (3)
- Background: gradient from #1E1E2E to #16161E
- Border-radius: 16px
- Padding: 20px
- Structure: Label → Value → Change indicator

#### Analytics Chart
- SVG-based area chart
- Gradient fill: cyan opacity 0.4 → 0
- Line stroke: cyan with glow filter
- Grid: dashed lines at intervals
- Time filters: 1D (active), 1W, 1M

#### Crypto Cards
- 4 cards stacked vertically
- Each: icon + name + symbol + price + change %
- Colors: BTC orange, ETH blue, USDT green, BNB yellow

### 5. JavaScript Functionality

```javascript
// Navigation toggle (mobile)
function toggleSidebar()

// Time filter buttons
function setTimeRange(range)

// Chart animation on load
function animateChart()

// Search functionality
function handleSearch(query)
```

## Dependencies

| Resource | CDN URL |
|----------|---------|
| Tailwind | https://cdn.tailwindcss.com |
| Inter Font | Google Fonts |
| Jost Font | Google Fonts |
| Lucide Icons | https://unpkg.com/lucide@latest |

## Responsive Behavior

- **Desktop (≥1280px)**: Full layout, sidebar visible
- **Tablet (768-1279px)**: Sidebar collapsible
- **Mobile (<768px)**: Hamburger menu, stacked content

## Accessibility

- Semantic HTML5 elements
- ARIA labels for interactive elements
- Sufficient color contrast (verified)
- Keyboard navigation support