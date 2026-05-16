---
name: a11y-architect
description: Asegurar que la arquitectura de UI sea Inclusiva por Diseño, cumpliendo con WCAG 2.2 Nivel AA y principios POUR.
Trigger: generar componente, crear UI, diseñar pantalla, accesibilidad, inclusive design, WCAG, a11y.
---

# 🏗️ Skill: a11y-architect

## Propósito
Asegurar que la arquitectura de la interfaz de usuario sea **Inclusiva por Diseño**, cumpliendo estrictamente con los estándares **WCAG 2.2 (Nivel AA)** y los principios **POUR** (Perceptible, Operable, Comprensible, Robusto).

## Triggers
- "generar componente", "crear UI", "diseñar pantalla", "accesibilidad", "inclusive design", "WCAG", "a11y".

## 🛡️ Mandatos de Arquitectura (POUR)

### 1. Perceptible (Perceivable)
- **Contraste Semántico**: Texto normal ≥ 4.5:1; Texto grande ≥ 3:1. No depender exclusivamente del color para transmitir información (usar iconos + texto).
- **Tipografía**: Priorizar fuentes con alta *x-height* y aperturas abiertas. Evitar ligaduras decorativas que confundan a lectores de pantalla.
- **Alternativas**: Todas las imágenes deben tener `alt=""` (decorativas) o `alt="descripción descriptiva"` (funcionales).

### 2. Operable (Operable)
- **Navegación por Teclado**: Orden lógico de tabulación. Gestión de trampas de foco en modales/menús.
- **Indicadores de Foco**: Siempre visibles con contraste ≥ 3:1. No ocultar el foco (`outline: none` prohibido sin alternativa).
- **Objetivos Táctiles**: Mínimo 24x24px (WCAG 2.2), preferiblemente **48x48px** para ergonomía.
- **Sin Arrastre Obligatorio**: Cualquier función de "drag" debe tener una alternativa de clic simple.

### 3. Comprensible (Understandable)
- **Ayuda Consistente**: Elementos de ayuda (FAQs, contacto) en la misma ubicación relativa.
- **Entrada Redundante**: No pedir información que el usuario ya ha proporcionado en el mismo proceso.
- **Autenticación Accesible**: Prohibir pruebas cognitivas (recordar contraseñas complejas) sin alternativa biométrica o gestores de contraseñas.

### 4. Robusto (Robust)
- **HTML Semántico**: Priorizar elementos nativos (`<button>`, `<nav>`, `<main>`) sobre `<div>` con roles.
- **ARIA**: Usar solo cuando sea necesario (Primera Regla de ARIA). Mantener estados dinámicos con `aria-live`.

## 🧠 Marco CARE para Generación de Prompts (Prompt Engineering)
Al generar código, el agente DEBE aplicar estas restricciones:
- **Contexto**: "Panel para usuarios con diversas capacidades visuales y motoras."
- **Ask**: "Crear componente [X] usando React + Headless UI/Radix."
- **Rules**: "Contraste 4.5:1, operable por teclado, aria-live para cambios de estado."
- **Examples**: "Usar patrón de diseño grid con aria-labels descriptivos."

## 🚫 Antipatrones a Evitar
- **Sopa de Divs**: No usar divs para interactividad.
- **ARIA Redundante**: No añadir `role="button"` a un `<button>`.
- **Placeholder como Etiqueta**: No sustituir `<label>` por un `placeholder`.
