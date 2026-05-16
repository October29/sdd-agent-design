# Spec: Delish Restaurant (High-Fidelity Wireframe → Prototipo)

> **Fuente:** Figma `nxOmLpnFczRDMa4DLZQYiy` (Delish - home-one)
> **Diseño:** Alta Fidelidad (Composición Compleja)
> **Sistema de Diseño:** Delish Modern (Acentos #ffac01) + Emerald Ledger (Semántica)
> **Fecha:** 2026-04-14

---

## Escenarios Given/When/Then

### Escenario 1: Experiencia Hero
**Given** que un comensal potencial visita el sitio
**When** carga la landing page
**Then** debe ver un Hero impactante con:
- Imagen de fondo de alta calidad (Comida/Ambiente)
- Titular en tipografía Jost/Kumbh Sans (Grande, impactante)
- Botón de "Reservar Mesa" con acento naranja (#ffac01)

### Escenario 2: Exploración del Menú
**Given** la sección de menú
**When** el usuario navega
**Then** debe ver los platos organizados por categorías (Breakfast, Lunch, Dinner)
**And** cada plato con: nombre, descripción, precio y etiqueta "Best Seller" si aplica.

### Escenario 3: Reserva de Mesa
**Given** el formulario de reserva
**When** el usuario ingresa sus datos (Fecha, Hora, Personas)
**Then** debe recibir una confirmación visual elegante siguiendo el estilo Emerald Ledger (Transparente y Seguro).

### Escenario 4: Testimonios y Confianza
**Given** la sección de social proof
**Then** debe mostrar citas de clientes con avatares circulares y estrellas de calificación en color dorado (#ffac01).

---

## Reglas de Diseño (Alta Fidelidad)

### 1. Colores y Contraste
- **Background Principal:** `#090403` (Deep Black/Brown).
- **Acento Primario:** `#ffac01` (Orange-Gold) para botones, iconos y precios.
- **Texto:** Blanco para headers, `#bbbbbb` para descripciones.
- **APCA:** Asegurar contraste Lc ≥ 75 en botones y titulares principales.

### 2. Geometría y Espaciado
- **Border Radius:** `rounded-none` o `rounded-sm` para una estética "Fine Dining" sofisticada.
- **Spacing:** Uso intensivo de `py-24` para separar secciones (espacio negativo de lujo).
- **Grid:** Layout de 12 columnas con composiciones asimétricas en la sección "About Us".

---

## Mapeo de Componentes

| Elemento | Estilo / Token |
|----------|----------------|
| Header | Sticky, Transparent → Black Blur |
| Hero Headline | Jost 72px Bold, Line-height 1.1 |
| Buttons | Solid #ffac01, Texto Negro, Uppercase |
| Menu Card | Surface High #1a1a1a, Hover: Border #ffac01 |
| Icons | Font Awesome, Color Orange-Gold |
