# Proposal: Ensayo Dashboard

## Intent

Replicar el diseño de Figma "ensayo" en una página web funcional usando HTML, Tailwind CSS y JavaScript.

## User Context

| Aspect | Value |
|--------|-------|
| Who | Desarrolladores y diseñadores que necesitan una referencia de implementación |
| Task | Convertir prototipo Figma en código funcional |
| Environment | Navegador web moderno |

## Requirements Summary

### Diseño Detectado
- **Tipo**: Landing page para restaurante
- **Secciones**: Navbar, Hero, Stats, Menu Grid, About, Reservation, Footer
- **Estilo**: Dark theme con accent en #CB3A1A (naranja-rojo)

### Tokens Extraídos
| Token | Valor |
|-------|-------|
| Primary | #CB3A1A |
| Secondary | #111111 |
| Background | #0D0D0D |
| Text Primary | #FFFFFF |
| Text Secondary | #9CA3AF |
| Accent | #22C55E (verde para positivos) |

## Approach

1. Extraer estructura del archivo Figma
2. Identificar componentes principales
3. Mapear a componentes HTML/Tailwind
4. Implementar con diseño responsivo

## Risks

- Imágenes de stock pueden no coincidir exactamente
- Animaciones complejas pueden requerir más desarrollo

## Rollback Plan

Mantener el archivo HTML generado en `screens/ensayo-dashboard.html` como versión de referencia.

## Affected Components

- Navbar
- Hero Section  
- Stats Cards
- Menu Grid (4 productos)
- About Section
- Reservation Form
- Footer