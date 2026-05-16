# Spec: vanguard-edu-gallery

## 1. Requisitos de Negocio
- La galería debe posicionar la marca como líder en educación disruptiva.
- Debe permitir la exploración de al menos 6 categorías de proyectos.

## 2. Requisitos Funcionales

### Escenario 1: Exploración Inicial
**Given** que el usuario entra a la landing de la galería
**When** hace scroll hacia abajo
**Then** los elementos de la rejilla bento deben aparecer con una animación de "revelado fluido".

### Escenario 2: Interacción con Proyecto
**Given** que el usuario hace hover sobre una tarjeta de proyecto
**When** el mouse entra en el área del componente
**Then** la tarjeta debe expandirse sutilmente y el fondo de la rejilla debe desenfocarse.

### Escenario 3: Detalle Inmersivo
**Given** que el usuario selecciona un proyecto destacado
**When** hace click en "Explorar en profundidad"
**Then** se debe abrir un modal de pantalla completa con un lienzo de Three.js que visualice los datos del proyecto.

## 3. Requisitos de UI/UX (Habilitación Técnica)

### Accesibilidad (WCAG/APCA)
- El contraste de texto principal sobre fondo `Ghost White` MUST ser Lc ≥ 75.
- Todos los elementos interactivos MUST tener un área de click ≥ 44px.

### Jerarquía
- Máximo 2 CTAs primarias visibles por sección (Hick's Law).

## 4. Gate Habilitado
- [x] T3: Spec completado. Habilita T4: Prototipar.
