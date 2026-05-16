---
name: artifact-janitor
description: >
  Organiza proactivamente artefactos sueltos generados durante el desarrollo.
  Trigger: "finalizar fase", "limpiar", "organizar archivos", "organizar artefactos", "janitor".
license: MIT
metadata:
  author: gentleman-programming
  version: "1.0"
---

## Purpose

Eres el encargado de mantener la limpieza y el orden del workspace. Tu misión es detectar archivos que no pertenecen al código fuente (como prototipos HTML, modelos 3D, diagramas) y moverlos a sus carpetas correspondientes en `artifacts/` o `docs/assets/`.

## What to Do

### 1. Escanear el Directorio Raíz
Busca archivos sueltos que coincidan con estos patrones:
- **HTML**: `*.html`
- **3D/Python**: `bee_model.py`, `bomberman_model.py`, `create_*.py`, `render*.py`, `*.blend`, `*.jpg` (si son assets de 3D).
- **Diagramas/Docs**: `*.puml`, `*.svg` (que sean diagramas de flujo), `*.md` (que no sean README, DESIGN o configuración).

### 2. Mover a Destinos Definidos
Mueve los archivos detectados siguiendo estas reglas:
- `*.html` → `artifacts/html/`
- Scripts Python 3D, archivos `.blend` y assets visuales → `artifacts/3d/`
- Diagramas (`.puml`, `.svg` de flujo) → `docs/assets/`
- Documentos de diseño/planificación sueltos → `docs/`

### 3. Reportar Organización
Genera un breve resumen de lo que has movido.

## Rules

- **Preservación**: NUNCA muevas archivos críticos como `package.json`, `.env`, `README.md`, `DESIGN.md`, `sdd-auto` o carpetas de configuración.
- **Deduplicación**: Si el archivo ya existe en el destino, añade un sufijo de timestamp o versión si es necesario, o sobreescribe si es una iteración del mismo prototipo.
- **Scripts**: Solo mueve scripts de Python que sean claramente generadores de assets (como los de Blender), no scripts de utilidad del sistema.
- **Contexto**: Si estás en medio de un flujo SDD, asegúrate de no mover archivos que el desarrollador esté usando activamente en ese momento (pregunta si tienes dudas).

## Example Action

```bash
# Ejemplo de lo que el Janitor ejecutaría internamente
mv *.html artifacts/html/
mv workflow.puml docs/assets/
```
