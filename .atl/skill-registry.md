# Skill Registry

**Delegator use only.** Any agent that launches sub-agents reads this registry to resolve compact rules, then injects them directly into sub-agent prompts. Sub-agents do NOT read this registry or individual SKILL.md files.

See `_shared/skill-resolver.md` for the full resolution protocol.

## User Skills

| Trigger | Skill | Path |
|---------|-------|------|
| When the user asks to create, modify, or manage 3D objects, scenes, or characters in Blender. | blender | /home/autumn/sdd-agent-desing/.agents/skills/blender/SKILL.md |
| "generar componente", "crear UI", "diseñar pantalla", "accesibilidad", "inclusive design", "WCAG", "a11y". | a11y-architect | /home/autumn/sdd-agent-desing/.agents/skills/a11y-architect/SKILL.md |
| "auditar accesibilidad", "verificar a11y", "contraste de color", "validar accesibilidad", "ejecutar axe", "apca check". | a11y-audit | /home/autumn/sdd-agent-desing/.agents/skills/a11y-audit/SKILL.md |
| Analyze Stitch projects and synthesize a semantic design system into DESIGN.md files | design-md | /home/autumn/sdd-agent-desing/.agents/skills/design-md/SKILL.md |
| UI review, animations, design engineering, /review, /polish, /spring, /stagger. | emil-kowalski | /home/autumn/sdd-agent-desing/.agents/skills/emil-kowalski/SKILL.md |
| When user wants clean design, minimal UI, simplicity-focused design, or design system guidance. | clean | /home/autumn/sdd-agent-desing/.agents/skills/design-system/SKILL.md |
| Generating fully functional, interactive, and visually stunning single-file web applications (Ephemeral Apps). | gen-ui | /home/autumn/sdd-agent-desing/.agents/skills/gen-ui/SKILL.md |
| Professional-grade interfaces following the "Impeccable" framework. | impeccable | /home/autumn/sdd-agent-desing/.agents/skills/impeccable/SKILL.md |
| Transforms vague UI ideas into polished, Stitch-optimized prompts. | enhance-prompt | /home/autumn/sdd-agent-desing/.agents/skills/enhance-prompt/SKILL.md |
| Unified entry point for Stitch design work (enhancement, synthesis, generation). | stitch-design | /home/autumn/sdd-agent-desing/.agents/skills/stitch-design/SKILL.md |
| Teaches agents to iteratively build websites using Stitch with an autonomous baton-passing loop pattern | stitch-loop | /home/autumn/sdd-agent-desing/.agents/skills/stitch-loop/SKILL.md |
| When creating a pull request, opening a PR, or preparing changes for review. | branch-pr | /home/autumn/sdd-agent-desing/.agents/skills/branch-pr/SKILL.md |
| When writing Go tests, using teatest, or adding test coverage. | go-testing | /home/autumn/sdd-agent-desing/.agents/skills/go-testing/SKILL.md |
| When creating a GitHub issue, reporting a bug, or requesting a feature. | issue-creation | /home/autumn/sdd-agent-desing/.agents/skills/issue-creation/SKILL.md |
| "judgment day", "judgment-day", "review adversarial", "dual review", "doble review", "juzgar", "que lo juzguen". | judgment-day | /home/autumn/sdd-agent-desing/.agents/skills/judgment-day/SKILL.md |
| When user asks to create a new skill, add agent instructions, or document patterns for AI. | skill-creator | /home/autumn/sdd-agent-desing/.agents/skills/skill-creator/SKILL.md |
| "sdd init", "iniciar sdd", "openspec init", "initialize SDD" | sdd-init | /home/autumn/sdd-agent-desing/.agents/skills/sdd-init/SKILL.md |
| "sdd empatizar", "empatizar", "crear empathy map", "T1" | sdd-empatizar | /home/autumn/sdd-agent-desing/.agents/skills/sdd-empatizar/SKILL.md |
| "sdd explore", "explorar", "investigar cambio", "explorar código", "T2" | sdd-explore | /home/autumn/sdd-agent-desing/.agents/skills/sdd-explore/SKILL.md |
| "sdd idear", "ideación", "crear variantes", "T3" | sdd-idear | /home/autumn/sdd-agent-desing/.agents/skills/sdd-idear/SKILL.md |
| "sdd spec", "escribir specs", "especificaciones", "crear spec" | sdd-spec | /home/autumn/sdd-agent-desing/.agents/skills/sdd-spec/SKILL.md |
| "sdd design", "diseño técnico", "architectural design" | sdd-design | /home/autumn/sdd-agent-desing/.agents/skills/sdd-design/SKILL.md |
| "sdd prototipar", "prototipo", "user flows", "composición", "T4" | sdd-prototipar | /home/autumn/sdd-agent-desing/.agents/skills/sdd-prototipar/SKILL.md |
| "sdd tasks", "breakdown", "task list", "dividir tareas" | sdd-tasks | /home/autumn/sdd-agent-desing/.agents/skills/sdd-tasks/SKILL.md |
| "sdd apply", "implementar", "implement change", "codear", "T5" | sdd-apply | /home/autumn/sdd-agent-desing/.agents/skills/sdd-apply/SKILL.md |
| "sdd probar", "usability test", "probar usabilidad", "validar estados" | sdd-probar | /home/autumn/sdd-agent-desing/.agents/skills/sdd-probar/SKILL.md |
| "sdd verify", "verificar", "validar implementación" | sdd-verify | /home/autumn/sdd-agent-desing/.agents/skills/sdd-verify/SKILL.md |
| "sdd iterar", "iteration brief", "decisión final", "T6" | sdd-iterar | /home/autumn/sdd-agent-desing/.agents/skills/sdd-iterar/SKILL.md |
| "sdd archive", "archivar", "complete change", "cerrar cambio" | sdd-archive | /home/autumn/sdd-agent-desing/.agents/skills/sdd-archive/SKILL.md |
| "finalizar fase", "limpiar", "organizar archivos", "organizar artefactos", "janitor" | artifact-janitor | /home/autumn/sdd-agent-desing/.agents/skills/artifact-janitor/SKILL.md |
| "sdd dt-flow", "flujo completo", "prompt to artifact", "ciclo 6 tiempos" | sdd-dt-flow | /home/autumn/sdd-agent-desing/.agents/skills/sdd-dt-flow/SKILL.md |
| "figma replicate", "replicar figma", "convertir figma a web", "figma to web", "design to code" | figma-replicator | /home/autumn/sdd-agent-desing/.agents/skills/figma-replicator/SKILL.md |

## Compact Rules

Pre-digested rules per skill. Delegators copy matching blocks into sub-agent prompts as `## Project Standards (auto-resolved)`.

### blender
- Pre-flight: Call `get_scene_info()` to verify the MCP Bridge is active before modeling.
- Self-Contained: ALWAYS include `import bpy`, `import math` etc. INSIDE the script string.
- Errors: Wrap code in try/except and log errors to `blender_error.log` for debugging.
- Transforms: ALWAYS apply scale/rotation (Ctrl+A) before modifiers.
- PBR: Use `Principled BSDF`. metallic=1.0 for metals, 0.0 for non-metals.
- Hierarchy: Name objects descriptively (e.g., `Mesh_Tree_01`).
- Port: Default port is 9876. Verify `ss -tuln | grep 9876` if connection fails.

### a11y-architect
- WCAG 2.2 (Nivel AA) compliance: Contrast text normal ≥ 4.5:1; Large ≥ 3:1. 
- Icons + Texto: No depender exclusivamente del color para transmitir información.
- Foco: Siempre visible (contraste ≥ 3:1); prohibido `outline: none` sin alternativa.
- Táctil: Mínimo 24x24px (WCAG 2.2), preferiblemente 48x48px para ergonomía.
- Semántica: Priorizar elementos nativos (`<button>`, `<nav>`, `<main>`) sobre divs.
- ARIA: Usar solo si es necesario (Primera Regla de ARIA); mantener estados con `aria-live`.
- No usar placeholders como etiquetas de formulario.

### a11y-audit
- Ejecutar `./scripts/check-a11y.sh [archivo.html]` para identificar violaciones de axe-core.
- Validación APCA: Texto normal Lc 75+ (AA) / Lc 90+ (AAA); Texto grande Lc 60+ (AA) / Lc 75+ (AAA).
- Navegación: Verificar `tabindex`, gestión de foco y ausencia de trampas de teclado.
- Estructura: Único `<h1>`, secuencia lógica de encabezados sin saltos.
- Formularios: Asociación programática obligatoria de `<label>` e inputs.
- Remediación: Proponer parches inmediatos ante cualquier fallo crítico detectado.

### design-md
- Analizar proyectos Stitch para sintetizar "Semantic Design System" en `DESIGN.md`.
- Extraer tokens visuales (Tailwind, CSS) y convertirlos en lenguaje natural descriptivo.
- Colores: Definir Nombre Descriptivo + (#hex) + Rol Funcional (ej: "Deep Muted Teal-Navy" #294056).
- Geometría: Traducir clases (ej: `rounded-full` → "Pill-shaped", `rounded-lg` → "Subtly rounded").
- Atmosphere: Usar adjetivos evocadores (Minimalist, Utilitarian, Airy) para capturar el "vibe".
- Estructura obligatoria: Atmosphere, Palette, Typography, Component Stylings, Layout Principles.

### emil-kowalski
- Respuesta inicial OBLIGATORIA: "I'm ready to help you build interfaces... animations.dev".
- Reviews: Usar SIEMPRE tabla Markdown con columnas Antes/Después/Por qué.
- Easing: Usar `ease-out` para entrar/salir; NUNCA usar `ease-in` en UI (se siente lento).
- Velocidad: Animaciones de UI deben durar menos de 300ms (estándar: 150-250ms).
- Interacción: Añadir `transform: scale(0.97)` en `:active` para elementos presionables.
- Técnica: Solo animar `transform` y `opacity` (GPU first). Usar `translateY(100%)` para consistencia.

### enhance-prompt
- Pipeline: Evaluar plataforma, tipo de página, estructura y estilo visual.
- Keywords UI/UX: Reemplazar términos vagos con nombres de componentes específicos.
- Vibe: Amplificar con adjetivos descriptivos (clean, minimal, sophisticated, vibrant).
- Colores: Formatear como "Nombre Descriptivo (#hexcode) para rol funcional".
- Estructura: Organizar el prompt final en secciones numeradas (Header, Hero, Content, Footer).
- DESIGN SYSTEM (REQUIRED): Siempre incluir este bloque en el prompt generado para Stitch.

### gen-ui
- Salida de archivo único: Página HTML completa (`<!DOCTYPE html>` a `</html>`).
- Interactividad: Usar vanilla JS, Lucide Icons, Tone.js, Chart.js; evitar muros de texto.
- Verificación: Usar herramientas de búsqueda para validar datos, fechas y estadísticas.
- Sin Placeholders: Implementar funcionalidad real (local storage, simulación lógica) sin mock data.
- Visual: Usar Tailwind CSS (Play CDN) y Pollinations para generación de imágenes.
- Envoltura: La salida final DEBE estar entre `<!-- HTML_START -->` y `<!-- HTML_END -->`.

### impeccable
- Preparación: Ejecutar `impeccable teach` antes de cualquier trabajo de diseño.
- Contexto: Establecer Brand Personality (Playful vs Corporate) y Quality Bar (MVP vs Flagship).
- OKLCH: Usar colores perceptuales y neutros teñidos (evitar grises puros).
- Anti-patrones: No usar Inter-only, no usar tarjetas anidadas, no usar Negro Puro (#000).
- Layout: Usar `clamp()` y container queries para diseño fluido.
- Jerarquía: Profundidad mediante capas de color (`Background` -> `Surface Low` -> `Surface High`).

### prompt-optimizer
- Local-First: Intentar usar `scripts/prompt-compressor.js` con Ollama/Llama 3.1.
- Failsafe: Si falla la IA local, usar el prompt original sin detenerse.
- Formato: Estructura YAML o Markdown compacto en Inglés Técnico Denso.
- Integridad: No eliminar rutas, variables o requisitos técnicos críticos.
- Reporte: Mostrar % de ahorro y tokens guardados en cada optimización.
- Restricción: No optimizar prompts cortos o contenido puramente creativo/narrativo.

### stitch-design
- Mejora de Prompts: Transformar ideas en prompts estructurados con terminología UI/UX.
- Síntesis de Diseño: Crear `.stitch/DESIGN.md` como "fuente de verdad" del proyecto.
- Asset Sync: Descargar automáticamente HTML y capturas a `.stitch/designs/`.
- Routing: Dirigir a flujos `text-to-design`, `edit-design` o `generate-design-md`.
- Consistencia: Asegurar que cada nueva pantalla use los tokens establecidos en el proyecto.

### stitch-loop
- Baton System: Leer/Escribir tareas en `.stitch/next-prompt.md` para mantener el ciclo.
- Metadatos: Persistir IDs de proyecto y pantallas en `.stitch/metadata.json`.
- Integración: Mover HTML de `designs/` a `site/public/` y corregir rutas de assets.
- Documentación: Actualizar `.stitch/SITE.md` (Sitemap y Roadmap) en cada iteración.
- Regla Crítica: Siempre incluir el bloque de sistema de diseño de `DESIGN.md` en el prompt.

### branch-pr
- Vinculación: Cada PR DEBE enlazar un issue aprobado (`Closes #N`).
- Labels: Cada PR DEBE tener exactamente una etiqueta `type:*`.
- Ramas: Nombre formato `tipo/descripcion` (ej: `feat/user-login`).
- Commits: Seguir formato convencional `tipo(scope): descripcion`.
- Template: Incluir Resumen, Tabla de Cambios y Plan de Pruebas.

### go-testing
- Pattern: Usar Table-Driven Tests para múltiples casos de prueba.
- Bubbletea: Probar transiciones de estado de `Model.Update()` directamente.
- TUI Flow: Usar `teatest.NewTestModel()` para flujos interactivos.
- Golden Files: Validar salida visual (`View()`) contra archivos `.golden`.
- Mocks: Usar interfaces para mockear info de sistema y `t.TempDir()` para archivos.

### issue-creation
- Plantillas: OBLIGATORIO usar Bug Report o Feature Request (prohibido issues en blanco).
- Estado Inicial: Todos los issues reciben `status:needs-review` automáticamente.
- Aprobación: Un maintainer DEBE añadir `status:approved` antes de abrir un PR.
- Dudas: Las preguntas van a GitHub Discussions, no a Issues.

### judgment-day
- Protocolo: Lanzar DOS sub-agentes Juez en paralelo (async, blind review).
- Síntesis: Orquestador compara resultados y categoriza (Confirmed, Suspect, Contradiction).
- Ciclo de Arreglo: Delegar un agente Fixer para incidencias confirmadas (Máximo 2 iteraciones).
- Skill Resolution: Inyectar reglas compactas del registro en los prompts de jueces y fixer.
- Independencia: Los jueces no saben de la existencia del otro; el orquestador no revisa código.

### skill-creator
- Cuándo crear: Patrones repetidos, convenciones de proyecto o flujos complejos.
- Estructura: Carpeta propia con `SKILL.md` (frontmatter + trigger obligatorio).
- Regla Frontmatter: La descripción DEBE incluir "Trigger: {keywords}".
- Referencias: Solo usar rutas LOCALES en la sección de referencias.
- Registro: Añadir nuevas habilidades a `docs/AGENTS.md` tras la creación.

### skill-registry
- Scan: Glob `*/SKILL.md` en todos los directorios de skills conocidos; deduplicar por nombre (proyecto > usuario).
- Compact Rules: Pre-digerir las reglas clave de cada skill en un bloque de 4-6 bullets.
- Escritura: Siempre escribir `.atl/skill-registry.md` independientemente del modo (openspec/engram).
- Engram: Si disponible, persistir con `mem_save(topic_key: "skill-registry")`.
- Formato: Tabla de User Skills + sección Compact Rules + tabla Project Conventions.

### sdd-init
- Detectar stack real antes de crear config (leer package.json, go.mod, pyproject.toml).
- Config context: máximo 10 líneas concisas — no prose, no ejemplos.
- Siempre escribir `.atl/skill-registry.md` como paso obligatorio (independiente del modo).
- openspec mode: crear estructura `openspec/{config.yaml,specs/,changes/,changes/archive/}`.
- Nunca crear archivos de spec placeholder — los specs se crean via sdd-spec durante un change.
- Si `openspec/` ya existe, reportar estado y preguntar al orquestador si actualizar.

### sdd-explore
- Output: `openspec/changes/{change-name}/exploration.md` (opcional pero recomendado).
- Explorar sin comprometerse: no escribir código, no crear specs, solo investigar.
- Reportar: stack actual, patrones en uso, riesgos, alternativas y recomendación de enfoque.
- Entregable mínimo: sección de Risks + recomendación de Next Phase.

### sdd-propose
- Output: `openspec/changes/{change-name}/proposal.md`.
- DEBE incluir: Intent, User Context (quién/tarea/entorno por ISO 9241-210), Requirements Summary, Risks, Rollback Plan.
- Identificar componentes UI y design tokens afectados.
- Cognitive load risk: documentar y mitigar explícitamente.

### sdd-spec
- Output: `openspec/changes/{change-name}/specs/{domain}/spec.md`.
- Usar formato Given/When/Then para TODOS los escenarios.
- Usar RFC 2119 (MUST, SHALL, SHOULD, MAY) para requisitos.
- Validar: Hick (≤2 CTAs primarias), Fitts (≥44px touch), Gestalt grouping, APCA thresholds.
- Definir Functional Role para cualquier color nuevo introducido.

### sdd-design
- Output: `openspec/changes/{change-name}/design.md`.
- Incluir diagrama de secuencia para flujos complejos (Mermaid).
- Aplicar DESIGN.md como Source of Truth: Tonal Stacking, APCA Lc, Geometría Semántica.
- Documentar Architecture Decisions con rationale (no solo qué, sino por qué).
- Tipografía: headline ≥3× body; usar tracking negativo para tamaños >24px.

### sdd-tasks
- Output: `openspec/changes/{change-name}/tasks.md`.
- Agrupar por fase: Discovery → Spec → Design → Implementation → Verification.
- Numeración jerárquica (1.1, 1.2) — cada tarea completable en una sesión.
- Incluir tarea de validación APCA y touch targets en toda fase de UI.
- sdd-apply actualiza este archivo marcando `[x]` a medida que avanza.

### sdd-apply
- Leer tasks.md y ejecutar en orden; marcar `[/]` al iniciar, `[x]` al completar cada tarea.
- Seguir DESIGN.md: Tonal Stacking, APCA Lc≥75 body / Lc≥60 large, touch targets ≥44px.
- Atomic Design: construir atoms → molecules → organisms → templates → pages.
- No inventar patrones nuevos — seguir los existentes en el codebase.
- Al finalizar: reportar tasks completadas, tests corridos, y pasar a sdd-verify.

### sdd-verify
- Output: `openspec/changes/{change-name}/verify-report.md`.
- Comparar CADA escenario del spec contra la implementación real.
- Ejecutar: `./scripts/check-a11y.sh` + `npx apca-check` en todos los pares texto/fondo.
- Verificar Hick (≤2 CTAs primarias), Fitts (≥44px), Gestalt grouping.
- Status: `pass` | `fail` | `partial`. Nunca marcar `pass` con escenarios sin verificar.

### sdd-archive
- Mover `openspec/changes/{change-name}/` → `openspec/changes/archive/YYYY-MM-DD-{name}/`.
- Mergear delta specs en `openspec/specs/{domain}/spec.md` (no sobreescribir — fusionar).
- Actualizar DESIGN.md si se introdujeron tokens nuevos.
- Advertir antes de mergear deltas destructivos (remociones grandes).
- El archive es un AUDIT TRAIL — nunca borrar ni modificar.

### artifact-janitor
- Preserve: DO NOT move `package.json`, `.env`, `README.md`, `DESIGN.md`, or `sdd-auto`.
- Targets: Move `.html` to `artifacts/html/`, 3D assets to `artifacts/3d/`, and diagrams to `docs/assets/`.
- Deduplication: Add timestamp or version suffix if a file with the same name exists in the destination.
- Context: Do not move files actively used in an ongoing SDD phase.

### figma-replicator
- Discovery: Usar figma_get_design_context para obtener contexto optimizado (no JSON crudo).
- Tokens: Extraer de VARIABLES primero, luego estilos. NO usar colores hardcoded.
- Mapping: Auto Layout → Tailwind flex, gap, p-*. NO position: absolute.
- Components: Identificar nuevos vs existentes. Usar Code Connect si está disponible.
- SPEC first: Generar SPEC.md antes de escribir código.
- Verificación: Usar figma_get_images para comparar screenshot del resultado vs Figma original.
- Meta: Target >95% paridad visual. Documentar discrepancias en el output.

### clean
- Simplicity: Preferir espacios en blanco generosos sobre complejidad visual.
- Tipografía: Escala 12/14/16/20/24/32 | Fuentes: Roboto, Poppins, Inconsolata.
- Colores: Palette funcional — primary, neutral, success, warning, danger. Tokens: primaria=#3B82F6.
- Espaciado: Grid base de 8pt.
- Accesibilidad: WCAG 2.2 AA, keyboard-first, estados de foco visibles, 44px+ touch targets.

### stitch-design
- Prompt Enhancement: Transformar ideas vagas en prompts estructurados UI/UX.
- DESIGN.md Synthesis: Crear `.stitch/DESIGN.md` como fuente de verdad del proyecto.
- Asset Management: Descargar HTML y screenshots a `.stitch/designs/`.
- Workflow Routing: Dirigir a flujos `text-to-design`, `edit-design` o `generate-design-md`.
- Stitch MCP: Usar herramientas stitch_generate_screen_from_text y stitch_edit_screen.

### stitch-loop
- Baton System: Leer/Escribir en `.stitch/next-prompt.md` para mantener el ciclo.
- Metadatos: Persistir IDs de proyecto y pantallas en `.stitch/metadata.json`.
- Integración: Mover HTML de `designs/` a `site/public/` y corregir rutas de assets.
- Documentación: Actualizar `.stitch/SITE.md` (Sitemap y Roadmap) en cada iteración.
- Consistencia: Siempre incluir bloque de sistema de diseño de `DESIGN.md` en el prompt.

### prompt-optimizer
- Local-First: Usar `scripts/prompt-compressor.js` con Ollama/Llama 3.1 si está disponible.
- Failsafe: Si falla IA local, usar prompt original sin detenerse.
- Formato: YAML o Markdown compacto en Inglés Técnico Denso.
- Integridad: No eliminar rutas, variables o requisitos técnicos críticos.
- Reporte: Mostrar % de ahorro y tokens guardados.

## Project Conventions

| File | Path | Notes |
|------|------|-------|
| docs/AGENTS.md | /home/autumn/sdd-agent-desing/docs/AGENTS.md | Skills index — read before any task |
| DESIGN.md | /home/autumn/sdd-agent-desing/DESIGN.md | Source of Truth — Semantic Engineering Framework |
| openspec/config.yaml | /home/autumn/sdd-agent-desing/openspec/config.yaml | SDD project config — rules per phase |
| sdd-auto | /home/autumn/sdd-agent-desing/sdd-auto | Entry point — scaffolds change + prints agent prompt |
| scripts/check-a11y.sh | /home/autumn/sdd-agent-desing/scripts/check-a11y.sh | A11y audit — run before any sdd-verify |
| .agents/skills/sdd-init/SKILL.md | /home/autumn/sdd-agent-desing/.agents/skills/sdd-init/SKILL.md | SDD Pipeline |
| .agents/skills/sdd-explore/SKILL.md | /home/autumn/sdd-agent-desing/.agents/skills/sdd-explore/SKILL.md | SDD Pipeline |
| .agents/skills/sdd-propose/SKILL.md | /home/autumn/sdd-agent-desing/.agents/skills/sdd-propose/SKILL.md | SDD Pipeline |
| .agents/skills/sdd-spec/SKILL.md | /home/autumn/sdd-agent-desing/.agents/skills/sdd-spec/SKILL.md | SDD Pipeline |
| .agents/skills/sdd-design/SKILL.md | /home/autumn/sdd-agent-desing/.agents/skills/sdd-design/SKILL.md | SDD Pipeline |
| .agents/skills/sdd-tasks/SKILL.md | /home/autumn/sdd-agent-desing/.agents/skills/sdd-tasks/SKILL.md | SDD Pipeline |
| .agents/skills/sdd-apply/SKILL.md | /home/autumn/sdd-agent-desing/.agents/skills/sdd-apply/SKILL.md | SDD Pipeline |
| .agents/skills/sdd-verify/SKILL.md | /home/autumn/sdd-agent-desing/.agents/skills/sdd-verify/SKILL.md | SDD Pipeline |
| .agents/skills/sdd-archive/SKILL.md | /home/autumn/sdd-agent-desing/.agents/skills/sdd-archive/SKILL.md | SDD Pipeline |
| .agents/skills/stitch-design/SKILL.md | /home/autumn/sdd-agent-desing/.agents/skills/stitch-design/SKILL.md | Design & UI |
| .agents/skills/stitch-loop/SKILL.md | /home/autumn/sdd-agent-desing/.agents/skills/stitch-loop/SKILL.md | Design & UI |
| .agents/skills/design-md/SKILL.md | /home/autumn/sdd-agent-desing/.agents/skills/design-md/SKILL.md | Design & UI |
| .agents/skills/enhance-prompt/SKILL.md | /home/autumn/sdd-agent-desing/.agents/skills/enhance-prompt/SKILL.md | Design & UI |
| .agents/skills/gen-ui/SKILL.md | /home/autumn/sdd-agent-desing/.agents/skills/gen-ui/SKILL.md | Design & UI |
| .agents/skills/impeccable/SKILL.md | /home/autumn/sdd-agent-desing/.agents/skills/impeccable/SKILL.md | Design & UI |
| .agents/skills/emil-kowalski/SKILL.md | /home/autumn/sdd-agent-desing/.agents/skills/emil-kowalski/SKILL.md | Design & UI |
| .agents/skills/a11y-architect/SKILL.md | /home/autumn/sdd-agent-desing/.agents/skills/a11y-architect/SKILL.md | Accessibility |
| .agents/skills/a11y-audit/SKILL.md | /home/autumn/sdd-agent-desing/.agents/skills/a11y-audit/SKILL.md | Accessibility |
| .agents/skills/judgment-day/SKILL.md | /home/autumn/sdd-agent-desing/.agents/skills/judgment-day/SKILL.md | Quality & Review |
| .agents/skills/skill-creator/SKILL.md | /home/autumn/sdd-agent-desing/.agents/skills/skill-creator/SKILL.md | Utility |
| .agents/skills/skill-registry/SKILL.md | /home/autumn/sdd-agent-desing/.agents/skills/skill-registry/SKILL.md | Utility |
| .agents/skills/issue-creation/SKILL.md | /home/autumn/sdd-agent-desing/.agents/skills/issue-creation/SKILL.md | Utility |
| .agents/skills/branch-pr/SKILL.md | /home/autumn/sdd-agent-desing/.agents/skills/branch-pr/SKILL.md | Utility |
| .agents/skills/prompt-optimizer/SKILL.md | /home/autumn/sdd-agent-desing/.agents/skills/prompt-optimizer/SKILL.md | Utility |
| .agents/skills/go-testing/SKILL.md | /home/autumn/sdd-agent-desing/.agents/skills/go-testing/SKILL.md | Utility |
| .agents/skills/blender/SKILL.md | /home/autumn/sdd-agent-desing/.agents/skills/blender/SKILL.md | 3D & Creative |
| .agents/skills/figma-replicator/SKILL.md | /home/autumn/sdd-agent-desing/.agents/skills/figma-replicator/SKILL.md | Figma to Web |
| figma-mcp-server/index.js | /home/autumn/sdd-agent-desing/figma-mcp-server/index.js | Enhanced Figma MCP with get_design_context |

Read the convention files listed above for project-specific patterns and rules.
