# Especificación: Dark Mode Toggle

## Requisitos Funcionales

### RQ-001: Toggle Visible
**Dado** que el usuario está en cualquier página  
**Cuando** mira el navbar  
**Entonces** ve un botón toggle con icono de tema

### RQ-002: Cambio de Tema
**Dado** que el usuario ve el toggle  
**Cuando** hace click  
**Entonces** el tema cambia (light ↔ dark) inmediatamente

### RQ-003: Icono Condicional
**Dado** que el tema es 'light'  
**Entonces** muestra icono de luna  
**Dado** que el tema es 'dark'  
**Entonces** muestra icono de sol

### RQ-004: Persistencia
**Dado** que el usuario seleccionó un tema  
**Cuando** recarga la página  
**Entonces** mantiene el tema seleccionado

### RQ-005: Preferencia Inicial
**Dado** que es la primera visita  
**Cuando** no hay tema guardado  
**Entonces** usa `prefers-color-scheme` del sistema

## Requisitos No Funcionales

### RNF-001: Accesibilidad
- Botón debe tener `aria-label` descriptivo
- Debe ser navegable por teclado (Tab + Enter/Space)
- Contraste 4.5:1 mínimo

### RNF-002: Performance
- Sin flash de tema incorrecto (FOUC)
- Hidratación antes del primer paint

### RNF-003: Escalabilidad
- ThemeContext debe permitir nuevos temas (ej: 'auto')

## Escenarios de Prueba

| ID | Escenario | Entrada | Esperado |
|----|-----------|---------|----------|
| E-001 | Primer visita | prefers-color-scheme: dark | Tema oscuro aplicado |
| E-002 | Toggle click | Click en botón | Tema alterna, ícono cambia |
| E-003 | Persistencia | Reload después de toggle | Tema mantiene selección |
| E-004 | Keyboard nav | Tab + Enter en toggle | Tema alterna |
| E-005 | Screen reader | VoiceOver en toggle | Anuncia "Cambiar a tema oscuro" |

## Dependencias
- Crear: `src/context/ThemeContext.tsx`
- Crear: `src/hooks/useTheme.ts`
- Modificar: `src/components/Navbar.tsx`
- Crear: `src/components/ThemeToggle.tsx`

## Criterios de Aceptación
- [ ] Toggle visible en navbar
- [ ] Click funciona sin errores
- [ ] Persistencia verificada
- [ ] A11y audit pasa
- [ ] No FOUC en carga
