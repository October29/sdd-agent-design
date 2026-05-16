---
name: a11y-audit
description: Auditar y validar el cumplimiento técnico de accesibilidad en componentes de UI, utilizando axe-core y validación de contraste APCA.
Trigger: auditar accesibilidad, verificar a11y, contraste de color, validar accesibilidad, ejecutar axe, apca check.
---

# 🔍 Skill: a11y-audit

## Propósito
Auditar y validar el cumplimiento técnico de accesibilidad en componentes de UI, utilizando el motor `axe-core` y la validación de contraste APCA.

## Triggers
- "auditar accesibilidad", "verificar a11y", "contraste de color", "validar accesibilidad", "ejecutar axe", "apca check".

## 🛠️ Herramientas y Protocolos

### 1. Auditoría Axe Core
- **Comando**: `./scripts/check-a11y.sh [archivo.html]`
- **Acción**: Identificar violaciones críticas, serias, moderadas y menores.
- **Fallo**: El script devuelve un código de error si hay fallos críticos o serios.
- **Remediación**: Proponer parches de código inmediatos ante cualquier fallo crítico detectado.

### 2. Validación Visual y Contraste (APCA)
- **Comando**: `npx apca-check [background] [foreground]`.
- **Estándar**: 
  - Texto normal: Lc 75+ (AA) / Lc 90+ (AAA).
  - Texto grande: Lc 60+ (AA) / Lc 75+ (AAA).
- **Ajuste**: Si el contraste falla, sugerir un color de la escala semántica de `DESIGN.md` que cumpla el ratio.

### 3. Auditoría de Navegación por Teclado
- **Protocolo**: 
  1. Verificar `tabindex`.
  2. Comprobar gestión de foco en elementos interactivos.
  3. Asegurar que no hay trampas de teclado (keyboard traps).

### 4. Auditoría de Semántica y Estructura
- **Encabezados**: Único `<h1>`, secuencia lógica sin saltos (`<h2>` -> `<h3>`).
- **Formularios**: Asociación programática de `<label>` e inputs.
- **Modales**: Trampa de foco (Focus Trap) activada.

## 📊 Reporte de Auditoría (Severity)
| Nivel | Acción Requerida |
| :--- | :--- |
| **Crítica** | Bloqueo inmediato de commit. Reparación obligatoria. |
| **Seria** | Reparación requerida antes de producción. |
| **Moderada** | Sugerencia de mejora UX. |
| **Menor** | Nota para futuras iteraciones. |

## 🔄 Flujo de Remediación
1. **Detección**: `axe-core` encuentra una violación (ej: botón sin aria-label).
2. **Localización**: Identificar la línea de código exacta.
3. **Propuesta**: Proponer el código corregido con la semántica correcta.
4. **Validación**: Re-ejecutar auditoría tras el parche.
