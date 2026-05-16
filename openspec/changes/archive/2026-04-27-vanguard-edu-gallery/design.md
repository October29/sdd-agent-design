# Design: vanguard-edu-gallery

## 1. Arquitectura Visual (Source of Truth)

### Atmósfera: "Conceptual Clarity"
- **Vibe**: Una galería de arte digital que respira, con mucho aire (whitespace) y movimientos orgánicos.
- **Rounding**: 12px para tarjetas (balance SaaS/Consumer), 9999px para botones (energía).
- **Motion**: Spring suave (stiffness: 100, damping: 10), ease-out para entradas.

## 2. Design Tokens

| Rol | Nombre | Hex | Rationale |
|-----|--------|-----|-----------|
| Background | Ghost White | #F8F9FA | Calidez minimalista |
| Surface Low | Silver Mist | #E9ECEF | Sutil diferenciación de capas |
| Text Primary | Deep Onyx | #1A1A1A | Contraste máximo (Lc 90+) |
| Accent | Electric Violet | #8A2BE2 | Innovación e intuición |

## 3. Componentes Clave

### BentoGrid
- Grid asimétrico que organiza proyectos por importancia.
- Usa `framer-motion` para el `layoutId` en transiciones.

### FluidCard
- Tarjeta interactiva con `scale` on hover.
- Contenido: Imagen de alta fidelidad + Título en Display Serif + Subtítulo técnico.

## 4. Estructura de Datos
```typescript
interface GalleryProject {
  id: string;
  title: string;
  description: string;
  category: 'methodology' | 'infrastructure' | 'digital' | 'pedagogy';
  featured: boolean;
  visualType: '2d' | '3d';
}
```

## 5. Gate Habilitado
- [x] T3: Design completado. Habilita T4: Prototipar.
