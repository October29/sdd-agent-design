# Proposal: Apple-Quality Optical Center Landing Page

## Intent
Crear una landing page para un Centro Óptico de lujo aplicando estrictamente los principios de diseño de Apple (HIG). El objetivo es pasar de una estética "glassmorphism" genérica a una arquitectura de "Materiales de Sistema" con vibrancia y profundidad real.

## Scope
- Implementación de **System Materials** (vibrancia saturada + blur).
- Aplicación de **Curvatura Continua (Squircles)** en contenedores principales.
- Tipografía optimizada con **Negative Tracking (-0.022em)**.
- Layout minimalista, aireado y centrado en la jerarquía visual de Apple.

## Technical Approach
- Usar **SF Pro Display / Inter** como tipografía base.
- Implementar capas de materiales (Ultra Thin, Thin, Thick) usando `backdrop-filter`.
- Estructura: Header flotante (Thin Material) + Hero (Large Title) + Colección (Squircle Cards) + Footer (Simple Line).
