# Informe Detallado: Flujo de Trabajo Integrado SDD-Stitch con TypeUI Semantics

## 📋 Resumen Ejecutivo

Este documento describe el flujo de trabajo completo para desarrollo de interfaces usando **Spec-Driven Development (SDD)** combinado con **Stitch MCP** y **TypeUI semantics**. Integra skills de `agent-teams-lite` (flujo SDD clásico) con skills especializados de Stitch (design-md, enhance-prompt, stitch-design, stitch-loop) y aprovecha el sistema de diseño "The Sovereign Vault" / Emerald Ledger definido en `DESIGN.md`.

## 🧩 Catálogo de Skills Integrados

### 🔹 Skills de SDD Clásico (agent-teams-lite)
| Skill | Trigger | Propósito Principal | Artefactos Clave |
|-------|---------|---------------------|------------------|
| `sdd-init` | `/sdd-init: [idea]` | Detecta stack, convenciones, arquitectura inicial | Contexto persistente (tags: `["sdd","code","init"]`) |
| `sdd-explore` | Investigar códigobase | Analiza componentes existentes, servicios, gaps técnicos | Contexto actualizado (tags: `["sdd","code","explore"]`) |
| `sdd-propose` | Definir scope | Establece intent, alcance, enfoque técnico | Propuesta en `openspec/changes/[feature]/proposal-[feature].md` |
| `sdd-spec` | Escribir requisitos | Detalla funcionales, no funcionales, escenarios | Spec en `openspec/changes/[feature]/spec-[feature].md` |
| `sdd-design` | Diseño técnico | Define arquitectura, componentes, decisiones de diseño | Diseño en `openspec/changes/[feature]/design-[feature].md` |
| `sdd-tasks` | Desglosar trabajo | Crea checklist de tareas implementables | Tareas en `openspec/changes/[feature]/tasks-[feature].md` |
| `sdd-apply` | Implementar | Escribe código real siguiendo spec/diseño | Código en `src/` o componentes generados |
| `sdd-verify` | Validar | Chequea conformidad con spec/diseño/principios UX | Informes de verificación, tests passing |
| `sdd-archive` | Cerrar feature | Mueve artifacts a ubicación permanente | Specs/tareas archivadas en `openspec/changes/archive/` |

### 🔹 Skills Especializados Stitch
| Skill | Trigger | Propósito Principal | Integración con TypeUI |
|-------|---------|---------------------|------------------------|
| `design-md` | Analizar pantalla Stitch | Sintetiza semánticas de diseño en `DESIGN.md` | **Extrae y documenta TypeUI semantics**: roles funcionales de colores, escala semántica de espaciado, principios de atmósfera |
| `enhance-prompt` | Refinar idea UI | Añade contexto semántico, palabras clave UI/UX, estructura | **Inyecta TypeUI**: traduce tokens de `DESIGN.md` a especificaciones semánticas (ej: "Esmeralda Vibrante (#6ee591) para CTAs primarios") |
| `stitch-design` | Generar/editar con Stitch | Orquesta workflows Stitch vía MCP | **Transporta TypeUI**: lleva el bloque semántico de `DESIGN.md` al prompt para Stitch MCP |
| `stitch-loop` | Construcción iterativa | Patrón batón para sitios web multi-página | **Consistencia TypeUI**: asegura que todas las páginas usen el mismo `.stitch/DESIGN.md` |

### 🔹 Skills de Soporte
| Skill | Propósito |
|-------|-----------|
| `skill-registry` | Gestiona discovery y carga de skills |
| `issue-creation` | Crea GitHub issues para bugs/features |
| `branch-pr` | Prepara pull requests para revisión |

---

## 🔄 Flujo de Trabajo End-to-End: Desde Prompt Inicial hasta Producto Terminado

### 📍 Fase 0: Preparación del Sistema de Diseño (TypeUI Foundation)
*Ocurrió previamente, pero es foundation para todo el flujo*
- **Entrada**: Pantalla de referencia en Stitch (o especificación inicial)
- **Skill Activado**: `design-md`
- **Proceso**:
  1. `list_projects` → `list_screens` → `get_screen` (Stitch MCP)
  2. Descarga HTML/CSS y screenshot
  3. Análisis de:
     - **Paleta semántica**: Colores con roles funcionales (ej: "Vibrant Emerald" = Acción primaria)
     - **Escala semántica**: Espaciado (`spacing scale: 3` = generoso pero profesional), redondeo (`ROUND_FOUR` = moderno-profesional)
     - **Principios de atmósfera**: "Autoridad silenciosa", "Profundidad tonal" (líneas 14-19 en DESIGN.md)
     - **Reglas críticas**: NO-Line Rule, CTA Texture, Máximo 2 acentos por sección
  4. Síntesis en `DESIGN.md` (source of truth)
- **Salida**: `DESIGN.md` actualizado con TypeUI semantics completas
- **Validación**: Reglas de contraste APCA (líneas 153-161), Ley de Hick/Fitts/Gestalt (líneas 123-152)

> 💡 **TypeUI en Acción**: Este paso define el **lenguaje semántico** que Stitch entenderá posteriormente. Sin este paso, los prompts carecerían de significado funcional para los tokens de diseño.

---

### 📍 Fase 1: Iniciación y Exploración SDD (`sdd-init` → `sdd-explore`)
**Trigger**: Usuario envía `/sdd-init: panel de control fintech con métricas en tiempo real`

#### Paso 1.1: `sdd-init`
- **Propósito**: Detectar contexto técnico inicial
- **Acciones**:
  - Lee `package.json` → Detecta stack: React + TypeScript + @headlessui/react
  - Revisa linters/tests → ESLint, Jest, Playwright configurados
  - Detecta convenciones: Conventional Commits, atomic commits
  - Persiste contexto en Engram/omega:  
    `mem_save(tags: ["sdd","code","init"], title: "sdd-init/fintech-dashboard", ...) `
- **Salida**: Contexto técnico básico almacenado
- **Artefacto**: Entrada en knowledge stack (Engram) con metadata de stack y convenciones

#### Paso 1.2: `sdd-explore`
- **Propósito**: Investigar codebase existente
- **Acciones**:
  - Busca componentes similares: `grep -r "metric" src/` → encuentra `MetricCard.tsx`
  - Analiza servicios: `src/services/` → encuentra WebSocket hook obsoleto
  - Identifica gaps: 
    - Necesita librería de gráficos en tiempo real (Recharts vs Victory)
    - Falta hook para manejo de datos de mercado
    - Componentes de tabla no soportan sorting/paginación avanzada
  - Actualiza contexto:  
    `mem_save(tags: ["sdd","code","explore"], title: "explore/fintech-dashboard", content: "Gaps: chart lib, realtime hook, advanced table")`
- **Salida**: Contexto técnico actualizado con hallazgos y gaps
- **Artefacto**: Entrada en knowledge stack con análisis de gaps

---

### 📍 Fase 2: Propuesta y Especificación (`sdd-propose` → `sdd-spec`)
**Trigger**: Continuación natural después de `sdd-explore`

#### Paso 2.1: `sdd-propose`
- **Propósito**: Definir intent, alcance y enfoque
- **Decisiones Tomadas**:
  - **Intent**: "Dashboard de trading profesional con visualización de órdenes en tiempo real y análisis de P&L"
  - **Alcance**: 
    - ✅ Frontend únicamente (backend/proveedor de datos ya existe)
    - ✅ Tres vistas principales: Hero métricas, gráfico de precios, tabla de órdenes
    - ❌ Gestión de órdenes (ya implementada en backend)
  - **Enfoque Técnico**:
    - Usar Recharts para gráficos (mejor manejo de realtime que Victory)
    - Hook custom `useMarketData` para WebSocket + reconexión automática
    - Tabla basada en @headlessui/combined con sorting/paginación
    - Tema oscuro basado estrictamente en `DESIGN.md`
- **Salida**: Propuesta documentada
- **Artefacto**: `openspec/changes/fintech-dashboard/proposal-fintech-dashboard.md`

#### Paso 2.2: `sdd-spec`
- **Propósito**: Especificar requisitos funcionales/no funcionales y escenarios
- **Especificaciones Creadas**:
  - **Funcionales**:
    - Mostrar gráfico de precios de activo seleccionado (área + velas)
    - Tabla de órdenes en tiempo real con columnas configurables
    - 4 KPIs hero: Balance total, P&L diario, Volumen 24h, Operaciones activas
    - Selector de rango de tiempo (1D, 1W, 1M, 3M, YTD, ALL)
    - Watchlist activa en barra lateral
  - **No Funcionales**:
    - Latencia <2s para actualizaciones de datos
    - Accesibilidad WCAG AA (enfocado en contraste APCA y navegación teclado)
    - Tema oscuro obligatorio (no hay modo claro en este sistema)
    - Máximo 7 elementos visibles simultáneos (Ley de Hick)
  - **Escenarios de Usuario**:
    - [UC-001] Al cargar, ver KPIs actualizados y gráfico de 1D
    - [UC-002] Al cambiar rango de tiempo, gráfico se actualiza <500ms
    - [UC-003] Al ordenar tabla por precio, se mantiene scroll position
    - [UC-004] Al seleccionar activo en watchlist, gráfico y KPIs cambian contexto
- **Salida**: Spec completo
- **Artefacto**: `openspec/changes/fintech-dashboard/spec-fintech-dashboard.md`

> 📌 **Nota TypeUI**: Las especificaciones incluyen referencias explícitas a semánticas de `DESIGN.md`:
> - "KPIs en Blanco Puro (#FFFFFF) sobre fondo Deep Navy (#00142b)"
> - "CTAs primarios usan gradiente Esmeralda Vibrante → Esmeralda Acento"
> - "Texto secundario en Variante de Superficie (#bdcabc) para reducir fatiga"

---

### 📍 Fase 3: Diseño Semántico y Prompt Enhancement (`sdd-design` → `enhance-prompt`)
**Trigger**: Después de tener spec lista

#### Paso 3.1: Opcional - Actualizar `DESIGN.md` (`design-md`)
- **Solo si**: Hay pantalla de referencia nueva o cambios significativos en el sistema de diseño
- **Proceso**: Mismo que Fase 0, pero enfocado en componentes del spec
- **Ejemplo de actualización potencial**: 
  - Añadir token para "Alertas de Precio" usando Error `#ffb4ab` (línea 42 en DESIGN.md)
  - Definir escala semántica para componentes de tabla (espaciado entre filas)
- **Salida**: `DESIGN.md` actualizado con nuevas semánticas TypeUI si aplica

#### Paso 3.2: `enhance-prompt` (Transformación Semántica Clave)
- **Entrada**: Idea vaga del spec (ej: "mostrar gráfico de precios en tiempo real")
- **Proceso de Mejora Semántica**:
  1. **Verifica `DESIGN.md`** → Extrae bloque completo de TypeUI semantics
  2. **Aplica mejoras**:
     - **Plataforma**: Añade "Web, Escritorio-first" (desde context)
     - **Tema**: "Oscuro, sofisticado, con acentos esmeralda" (De líneas 14-19 DESIGN.md)
     - **Fondo**: "Azul Marino Profundo (#00142b)" (Línea 25)
     - **Acento Principal**: "Esmeralda Vibrante (#6ee591) para métricas positivas y CTAs primarios" (Línea 26)
     - **Textos**: 
       - Principal: "Blanco Puro (#FFFFFF) para headlines y métricas" (Línea 46)
       - Secundario: "Variante de Superficie (#bdcabc) para cuerpo y metadata" (Línea 43)
     - **Geometría**: 
       - Redondeo: "Esquinas suavemente redondeadas (12px / ROUND_FOUR)" (Línea 56)
       - Espaciado: "Escala generosa (3x base) para reducir carga cognitiva" (Línea 57)
     - **Componentes**:
       - Botones: "Gradiente emerald 135° (#6ee591 → #50c878), texto #003919, sin borde" (Líneas 76-78)
       - Métricas: "Valor grande en blanco + overline emerald label-sm" (Línea 94)
  3. **Estructura la Página** (basado en spec):
     ```markdown
     **ESTRUCTURA DE PÁGINA:**
     1. **Encabezado:** Logo + navegación secundaria + selector de tiempo
     2. **Hero Métricas:** 4 KPIs grandes (balance, P&L diario, volumen, operaciones)
     3. **Sección Principal:** Gráfico de precios (área) + tabla de órdenes
     4. **Barra Lateral:** Watchlist + alertas de precio
     5. **Pie de Página:** Legal + links de soporte
     ```
- **Salida**: Prompt semánticamente rico y estructurado listo para Stitch MCP (puede guardarse en `output/` o usarse directamente)

> 🌟 **TypeUI en Acción Crítica**: 
> - Este es el punto donde **TypeUI se vuelve operativo**.
> - Las semánticas documentadas en `DESIGN.md` (roles funcionales de colores, escalas semánticas de espaciado/redondeo, principios de atmósfera) se traducen en **instrucciones precisas para Stitch**.
> - Sin este paso, Stitch recibiría un prompt genérico como "dark dashboard with chart" y produciría algo visualmente parecido pero semánticamente incorrecto (ej: usar azul genérico en lugar de esmeralda para acciones primarias, rompiendo la autoridad silenciosa del sistema).

---

### 📍 Fase 4: Generación y Validación Stitch (`stitch-design` → `sdd-verify`)
**Trigger**: Prompt mejorado listo

#### Paso 4.1: `stitch-design` → workflow `text-to-design`
- **Propósito**: Generar pantalla usando Stitch MCP con contexto semántico completo
- **Proceso**:
  1. `stitch-design` verifica/prepara `.stitch/DESIGN.md` (copia de `DESIGN.md` raíz)
  2. Llama a Stitch MCP: `generate_screen_from_text` con:
     - `projectId`: Desde `.stitch/metadata.json` o crea nuevo proyecto
     - `prompt`: El prompt mejorado de `enhance-prompt` (incluyendo bloque DEsign SYSTEM)
     - `deviceType`: `DESKTOP` (desde spec)
  3. Antes de descargar, verifica si archivos existen en `.stitch/designs/`
  4. Descarga assets:
     - HTML: `htmlCode.downloadUrl` → `.stitch/designs/fintech-dashboard.html`
     - PNG: `screenshot.downloadUrl` + `=w{width}` → `.stitch/designs/fintech-dashboard.png`
  5. Surfaces `outputComponents` (descripción textual y sugerencias de Stitch)
- **Salida**: Artefactos Stitch generados
- **Artefactos**:
  - `.stitch/designs/fintech-dashboard.html`
  - `.stitch/designs/fintech-dashboard.png`
  - Descripción textual en consola (ej: "Panel con 4 KPIs hero en blanco sobre navy, gráfico de área esmeralda...")

#### Paso 4.2: Validación Semántica y UX (`sdd-verify`)
- **Propósito**: Asegurar conformidad con spec, diseño y principios UX
- **Validaciones Ejecutadas**:
  - **Contra `DESIGN.md` (TypeUI Semantics)**:
    - `apca-check`: Valida contraste de todos los pares de colores vs umbrales APCA (líneas 153-161 DESIGN.md)
      - Ej: Blanco `#FFFFFF` sobre Deep Navy `#00142b` → Lc 95+ ≥ 75 ✅
      - Ej: Error `#ffb4ab` sobre Surface Low `#001c3a` → Lc 55-65 (verificar si ≥60 para large text) ⚠️ → Ajustar si necesario
    - Revisa uso correcto de tokens:
      - KPIs usan Blanco Puro sobre Deep Navy ✅
      - CTAs primarios usan gradiente emerald ✅
      - Texto secundario usa Variante de Superficie ✅
  - **Principios UX Científicos** (líneas 123-152 DESIGN.md):
    - Ley de Hick: Máximo 2 CTAs primarios visibles → Verifica hero section (2 CTAs: Comprar/Vender) ✅
    - Ley de Fitts: CTAs ≥48px altura → Mide botones en HTML generado ✅
    - Gestalt: Proximidad en forms (labels ≤8px de inputs) ✅
    - Carga cognitiva: ≤7 elementos visibles → Cuenta KPIs+gráfico+tabla hero = 4 elementos ✅
  - **Accesibilidad**:
    - Ejecuta `axe-core` contra HTML generado
    - Verifica navegación teclado, labels ARIA, contraste de foco
  - **Específico de Spec**:
    - Verifica presencia de 4 KPIs hero
    - Confirma gráfico es de tipo área (no velas por error)
    - Chequea que tabla tenga columnas configurables
- **Salida**: Resultado de verificación (pass/fail/warning)
- **Si Fallo**: 
  - Retorna a `sdd-apply` (ajustar código) o a `enhance-prompt` (refinar prompt semántico)
  - Ej: Si contraste de error falla, ajusta opacidad o sugiere usar texto más grande
- **Si Pass**: 
  - Continúa a siguiente fase
  - Surge sugerencias de Stitch (ej: "Considerar añadir subtítulo al gráfico para contexto") que pueden alimentar próxima iteración

#### Paso 4.3: Integración de Artefactos
- **Acciones**:
  - Mueve HTML generado: `.stitch/designs/fintech-dashboard.html` → `output/fintech-dashboard/2026-04-15T12-00-00Z.html`
  - Opcional: Copia a `screens/` para revisión visual manual
  - Actualiza documentación:
    - Añade entrada a `docs/informes/informe-optimizacion-prompts.md` con resultados
    - Documenta decisiones de diseño en `docs/workflows/`
- **Salida**: Artefacto final versionado y documentado
- **Artefacto Final**: 
  ```
  output/
  └── fintech-dashboard/
      ├── 2026-04-15T12-00-00Z.html
      └── 2026-04-15T12-00-00Z.png  (si se guarda screenshot)
  ```

> 🔁 **Ciclo de Retroalimentación TypeUI**: 
> - Si durante verificación se descubre que un token semántico necesita ajuste (ej: el verde esmeralda es demasiado intenso para uso prolongado), 
>   se actualiza `DESIGN.md` mediante `design-md` (usando la nueva pantalla como referencia)
> - Este `DESIGN.md` actualizado luego informa futuros prompts vía `enhance-prompt`
> - **TypeUI evoluciona con el sistema**, no es estático

---

### 📍 Fase 5: Cierre y Documentación (`sdd-archive`)
**Trigger**: Verificación exitosa

#### Paso 5.1: `sdd-archive`
- **Propósito**: Mover artifacts a ubicación permanente y documentar lecciones aprendidas
- **Acciones**:
  - Mueve spec/tareas a archive:
    - `openspec/changes/fintech-dashboard/spec-fintech-dashboard.md` → `openspec/changes/archive/fintech-dashboard-rev1/spec-...md`
    - Igual para `tasks-`, `proposal-`, `design-` (si existía)
  - Actualiza `docs/informes/` con informe de implementación:
    - Resume lo construido, decisiones de diseño, resultados de verificación
    - Incluye métricas: tiempo de carga, resultados APCA, etc.
  - Documenta workflow en `docs/workflows/` si es nuevo patrón
  - Actualiza `DESIGN.md` si se descubrieron nuevos tokens semánticos durante el proceso
- **Salida**: Feature archivada, conocimiento preservado
- **Artefactos**:
  - `openspec/changes/archive/fintech-dashboard-rev1/...`
  - `docs/informes/informe-fintech-dashboard-impl.md`
  - Posible actualización a `DESIGN.md`

---

## 🔄 Integración con Construcción Iterativa (stitch-loop)

Para proyectos de múltiples páginas (sitio web completo), el flujo se conecta con `stitch-loop`:

### 🔗 Punto de Conexión
- Después de completar una feature vía flujo SDD estándar, 
  el artefacto final (HTML válido y semánticamente correcto) 
  se convierte en la **base para la próxima iteración** en `stitch-loop`.

### 🔄 Cómo Funciona
1. **Setup Inicial**:
   - Ejecutar `design-md` en pantalla de referencia → crea `.stitch/DESIGN.md`
   - Crear `.stitch/SITE.md` con visión del sitio y roadmap inicial
   - Crear `.stitch/next-prompt.md` con primera tarea (ej: `page: login`)

2. **Cada Iteración de stitch-loop**:
   - Lee `.stitch/next-prompt.md` → extrae `page` y prompt
   - **Crucial**: El prompt **debe incluir** el bloque DEsign SYSTEM de `.stitch/DESIGN.md` 
     (esto es donde TypeUI asegura consistencia entre páginas)
   - Llama a Stitch MCP → genera página
   - Descarga assets a `.stitch/designs/`
   - Integra en sitio: mueve HTML a `site/public/`, fija paths, actualiza navegación
   - Actualiza `.stitch/SITE.md` (marca página como completada en sitemap)
   - **Actualiza `.stitch/next-prompt.md`** con próxima tarea (lee de roadmap/creative freedom)
   - Repite

### 🌐 Ventajas de esta Integración
- **Consistencia TypeUI Garantizada**: Cada página generada usa el mismo bloque semántico de `.stitch/DESIGN.md`
- **Evolución Coherente**: Si `DESIGN.md` se actualiza (via `design-md` en alguna iteración), 
  todas las páginas futuras heredan esas mejoras semánticas
- **Trazabilidad**: `SITE.md` documenta qué se construyó y en qué orden
- **Velocidad**: Evita re-especificar semánticas básicas en cada prompt

---

## 📁 Organización del Proyecto Post-Integral

Tras nuestra organización previa, la estructura ahora soporta ambos flujos:

```
sdd-agent-desing/
├── .agents/skills/                 # Todos los skills (SDD + Stitch + soporte)
│   ├── sdd-*/                      # Flujo SDD clásico (9 fases + soporte)
│   ├── design-md/                  # Síntesis de TypeUI semantics → DESIGN.md
│   ├── enhance-prompt/             # Inyección de TypeUI semantics en prompts
│   ├── stitch-design/              # Orquestación de generación Stitch
│   └── stitch-loop/                # Construcción iterativa con batón
├── DESIGN.md                       # **Source of Truth** - TypeUI semantics + reglas UX
├── openspec/                       # Especificaciones SDD (input para sdd-spec)
│   ├── changes/                    # Por feature
│   │   ├── fintech-dashboard/      # Ejemplo: spec, tareas, propuesta
│   │   └── archive/                # Features versionadas
│   ├── specs/                      # Features en formato Gherkin
│   ├── tokens/                     # Tokens de estilo (style-dictionary)
│   └── config.yaml                 # Configuración de specs
├── output/                         # Artefactos Stitch generados (por feature/fecha)
│   └── fintech-dashboard/
│       └── 2026-04-15T12-00-00Z.html
├── screens/                        # Definiciones de pantallas (HTML estático)
│   └── [pantallas de referencia]
├── docs/                           # Documentación organizada
│   ├── informes/                   # Informes de estado, implementación
│   ├── usabilidad/                 # Principios UX, guías de accesibilidad
│   ├── workflows/                  # Workflows de equipo, procesos
│   └── reference/                  # Guías técnicas (agents.md movido aquí)
├── experiments/                    # Ensayos, pruebas de concepto, productos generados
├── scripts/                        # Utilidades (ej: exporter de Figma assets)
├── sdd-auto                        # Script para flujos SDD automatizados
├── .env                            # Variables de entorno (STITCH_API_KEY, etc.) - **PROTEGIDO**
├── README.md                       # Visión general del proyecto y flujos
└── .gitignore                      # Protege .env, *.KEY.md, node_modules, caches
```

---

## ✅ Beneficios del Flujo Integrado

1. **Semántica Garantizada (TypeUI)**:
   - Las reglas de diseño no son solo líneas en un documento, 
     son instrucciones operativas que fluyen desde `DESIGN.md` → prompts → generación Stitch
   - Evita el "diseño por aproximación" donde lo visual parece correcto 
     pero rompe principios subyacentes (ej: usar esmeralda para texto secundario rompe la jerarquía visual)

2. **Trazabilidad Completa**:
   - Cada decisión de diseño (por qué un color tiene ese rol) 
     está documentada en `DESIGN.md` y conectada a specs mediante `enhance-prompt`
   - Los cambios en `DESIGN.md` son intencionales y rastreables vía `design-md`

3. **Validación Científica Integrada**:
   - No se espera a QA para descubrir problemas de contraste o carga cognitiva
   - Las verificaciones APCA, Ley de Hick/Fitts/Gestalt ocurren 
     en la fase de verificación (`sdd-verify`) antes de considerar el trabajo completo

4. **Iteración con Consistencia**:
   - `stitch-loop` no genera páginas visualmente similares sino 
     **semánticamente consistentes** gracias al bloque DEsign SYSTEM obligatorio en cada prompt
   - El sitio evoluciona manteniendo su autoridad silenciosa y profundidad tonal

5. **Separación de Responsabilidades Claras**:
   - Skills SDD se enfocan en *qué construir* y *cómo validar*
   - Skills Stitch se enfocan en *cómo generar* con precisión semántica
   - TypeUI es el puente semántico que hace posible esta separación

---

## 📈 Próximos Pasos Sugeridos

1. **Ejecutar un flujo completo de prueba**:
   ```bash
   /sdd-init: modal de confirmación de orden de compra
   ```
   Luego seguir el flujo naturalmente mediante los triggers de cada skill.

2. **Establecer gates de calidad automáticos**:
   - Configurar hook pre-commit que ejecute `apca-check` contra cambios en `DESIGN.md`
   - Integrar `axe-core` en pipeline de pruebas de componentes

3. **Crear plantillas de spec estándar**:
   - En `openspec/templates/` para acelerar escritura de specs
   - Incluir secciones prellenadas para referencias a `DESIGN.md`

4. **Documentar lecciones de TypeUI**:
   - En `docs/usabilidad/` añadir sección: 
     "Cómo evolucionar semánticas de diseño sin romper consistencia"
   - Ej: Cuando y cómo introducir nuevos colores funcionales

5. **Explorar integración con CI/CD**:
   - Usar `stitch-loop` con GitHub Actions para despliegue automático de sitios iterativos
   - Trigger: cambios en `.stitch/next-prompt.md`

Este flujo representa una maduración significativa del proceso SDD-Stitch, donde **TypeUI deja de ser un concepto abstracto para convertirse en el motor operativo que garantiza coherencia semántica, accesibilidad y calidad de diseño en cada artefacto generado**. 

¿Te gustaría que ejecutemos un ejemplo concreto de este flujo ahora, o que profundicemos en algún aspecto específico como la validación APCA o la estructura de los specs en `openspec/`?