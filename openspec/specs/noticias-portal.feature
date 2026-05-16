# Spec: Portal de Noticias (Figma Wireframe → Prototipo)

> **Fuente:** Wireframe Figma `XYk5gYONuj5wfQ7XNiLPK2` (Noticias)
> **Aplica DESIGN.md:** Emerald Ledger / The Sovereign Vault
> **Fecha:** 2026-04-14

---

## Escenarios Given/When/Then

### Escenario 1: Navegación Principal
**Given** que el usuario accede al portal de noticias
**When** la página carga
**Then** debe ver un header con el logo "Dynamo" y un menú de categorías (Mínimo 5 categorías)

### Escenario 2: Noticias Destacadas (Hero)
**Given** que hay noticias de última hora
**When** el usuario visualiza la parte superior
**Then** debe ver un carrusel o área destacada con:
- Imagen de gran formato (Glassmorphism overlay)
- Título de la noticia (Inter Semibold)
- Breve descripción/lead

### Escenario 3: Widgets Informativos
**Given** el sidebar derecho
**Then** debe mostrar:
- Estado del tiempo (Temperatura y Hora)
- Lista de próximos eventos con fecha destacada

### Escenario 4: Feed de Noticias (Estructura Fiel)
**Given** el cuerpo principal de la página dividido en dos secciones principales
**When** el usuario navega por el portal
**Then** debe ver:
- **Sección 1:** Título de categoría + 1 Tarjeta Grande (Full width o Span 2) + 4 Tarjetas Pequeñas en grid.
- **Sección 2:** Título de categoría + 2 Tarjetas Pequeñas + 2 Tarjetas Grandes + 2 Tarjetas Pequeñas.
**And** un total de 11 tarjetas de noticias activas, respetando la densidad del wireframe.

---

## Reglas UX Emerald Ledger

### 1. Jerarquía Visual (Gestalt)
- **Semejanza:** Todas las `Noticia_card_1` deben usar el mismo radio de borde (`rounded-xl`) y stacking tonal.
- **Proximidad:** Fecha y Título de la noticia deben estar a ≤ 4px de distancia.
- **Figura/Fondo:** El contenido principal usa `surface`, los widgets del sidebar usan `surface-low`.

### 2. Microinteracciones
- **Hover:** Las tarjetas de noticias deben elevarse sutilmente o cambiar a un estado glassmorphism al pasar el cursor (200ms transition).

### 3. Accesibilidad (APCA)
- Contraste Lc ≥ 75 para titulares sobre el fondo Deep Navy.
- Texto de cuerpo Lc ≥ 60 sobre superficie.

---

## Mapeo de Componentes

| Wireframe | Emerald Ledger Token |
|-----------|----------------------|
| Header | `surface-lowest` (#000e23) |
| Carrusel | `surface-high` (#0e2b4b) + Glass overlay |
| Card Noticia | `surface-low` (#001c3a) |
| Titular | White (#FFFFFF) |
| Fecha/Meta | On Surface Variant (#bdcabc) |
| Categoría Tag | Vibrant Emerald (#6ee591) |
