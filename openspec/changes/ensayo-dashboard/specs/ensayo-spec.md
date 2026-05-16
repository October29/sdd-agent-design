# Specification: Ensayo Dashboard

## Design Tokens

### Colors
| Role | Hex | Usage |
|------|-----|-------|
| Primary | #CB3A1A | Botones, acentos, CTAs |
| Secondary | #111111 | Fondos oscuros, textos |
| Background | #0D0D0D | Fondo principal |
| Card BG | #1E1E2E | Tarjetas |
| Success | #22C55E | Indicadores positivos |
| Danger | #EF4444 | Indicadores negativos |
| Text Primary | #FFFFFF | Títulos |
| Text Secondary | #9CA3AF | Descripciones |

### Typography
| Element | Font | Weight | Size |
|---------|------|--------|------|
| Logo | Jost | 700 | 22px |
| Nav | Inter | 400 | 14px |
| H1 Hero | Jost | 700 | 72px |
| H2 Section | Jost | 700 | 48px |
| Body | Inter | 400 | 16px |
| Caption | Inter | 400 | 14px |

### Layout
- Container max-width: 1440px
- Sidebar width: 280px
- Card border-radius: 16px
- Section padding: 80px vertical

## Components

### Navbar
- Fixed position, blur backdrop
- Logo con accent en "De" 
- Links: Dashboard, Exchange, Wallet, Mining, Settings
- Search bar, notifications, profile

### Stats Cards (3)
- Total Balance: $12,450.00 (+2.5%)
- Total Profit: $8,250.50 (+5.2%)
- Total Investment: $4,200.00 (-1.2%)
- Gradiente en background de cards

### Analytics Chart
- Área con gradiente cyan
- Línea con glow effect
- Filtros de tiempo: 1D, 1W, 1M
- Grid con líneas punteadas

### Market Trend Cards (4)
- Bitcoin: $43,250 (+2.5%)
- Ethereum: $2,850 (+3.8%)
- Tether: $1.00 (+0.0%)
- BNB: $312.50 (-1.2%)

## Scenarios

### Given el usuario abre la página
When la página carga completamente
Then debe mostrar el sidebar con navegación
And debe mostrar las 3 cards de stats
And debe mostrar el gráfico de analytics
And debe mostrar los 4 crypto cards

### Given los datos de stats
When se renderizan las cards
Then cada card debe mostrar: título, valor, cambio porcentual
And el cambio positivo debe ser verde (#22C55E)
And el cambio negativo debe ser rojo (#EF4444)

### Given el gráfico de analytics
When se renderiza
Then debe mostrar área con gradiente cyan
And debe mostrar línea con glow effect
And debe tener filtros de tiempo funcionales

## Acceptance Criteria

- [ ] Sidebar tiene 5 items de navegación
- [ ] Stats cards muestran valores con formato de moneda
- [ ] Porcentajes de cambio tienen el color correcto
- [ ] Gráfico renderiza con gradiente y línea
- [ ] Crypto cards muestran 4 criptomonedas
- [ ] Diseño es responsivo (mínimo 1024px)
- [ ] Todas las fuentes cargan correctamente
- [ ] Colores coinciden exactamente con tokens