# UX-SDD Workflow: Ingeniería de Usabilidad + Spec-Driven Development

> **Propósito:** Pipeline de diseño UI fundamentado en ciencia cognitiva y estándares ISO, automatizado con herramientas IA.
> **Fecha:** 2026-04-14
> **Framework base:** "Ingeniería de la Usabilidad" (ver `Ingeniería de la Usabilidad.md`)

---

## ¿Por qué este workflow?

El diseño UI tradicional se basa en intuición estética. Este workflow reemplaza la subjetividad con **evidencia científica**:

| Problema tradicional | Solución UX-SDD |
|----------------------|-----------------|
| "Me gusta/no me gusta" | Leyes matemáticas (Hick, Fitts) |
| "Se ve bien" | APCA contrast validation |
| "El cliente decidió" | ISO 9241-210 (centrado en el humano) |
| "Muchos elementos en pantalla" | Cognitive Load Theory (Sweller) |
| "Están separados" | Gestalt principles (proximidad, semejanza) |

---

## Pipeline Completo

```
┌─────────────────────────────────────────────────────────────────────┐
│                    ISO 9241-210 FOUNDATION                          │
│  "El diseño se basa en comprensión explícita de usuarios, tareas    │
│   y entornos. Los usuarios participan durante todo el desarrollo."  │
└──────────────────────────┬──────────────────────────────────────────┘
                           ▼
┌─────────────────────────────────────────────────────────────────────┐
│  FASE 0: DISCOVERY (Investigación de Contexto)                      │
│  ─────────────────────────────────────────────────────              │
│                                                                     │
│  Input: Necesidad de producto/feature                               │
│  Proceso:                                                           │
│    1. Análisis de Tareas Cognitivas (CTA)                           │
│       - ¿Qué procesos mentales realiza el usuario?                  │
│       - ¿Cómo toma decisiones? ¿Qué patrones reconoce?              │
│    2. Arquetipos de Usuario (basados en datos, no ficticios)        │
│       - Capacidades, limitaciones, riesgos de baja usabilidad       │
│    3. Contexto de Uso (ISO 9241-210)                                │
│       - ¿Quién? ¿En qué entorno? ¿Con qué limitaciones técnicas?    │
│    4. (Opcional) Wireframe de baja fidelidad en Figma               │
│       - Estructura básica sin diseño visual                         │
│       - Frames con posiciones y contenido placeholder               │
│       - Extraer con: npx figma-context-mcp --json                   │
│                                                                     │
│  Output: Documento de contexto de uso + wireframe Figma (opcional)  │
│  Agente: Design Strategist                                          │
│  Validación: ¿El modelo mental del usuario coincide con el sistema? │
│  Tool (si wireframe): Figma Context MCP                             │
└──────────────────────────┬──────────────────────────────────────────┘
                           ▼
┌─────────────────────────────────────────────────────────────────────┐
│  FASE 1: PROPOSAL (Propuesta de Cambio SDD)                         │
│  ─────────────────────────────────────────                          │
│                                                                     │
│  Input: Contexto de uso + necesidad                                 │
│  Proceso:                                                           │
│    1. Identificar componentes UI afectados                          │
│    2. Definir moodboard/referencia visual                           │
│    3. Plan de rollback si hay riesgo                                │
│    4. Declarar contexto de uso (quién, tarea, entorno)              │
│    5. Identificar riesgos de carga cognitiva y mitigación           │
│                                                                     │
│  Output: `proposal-<feature>.md` en `openspec/changes/`             │
│  Agente: Design Strategist                                          │
│  UX Check: ¿Se declaró el contexto ISO 9241-210?                    │
└──────────────────────────┬──────────────────────────────────────────┘
                           ▼
┌─────────────────────────────────────────────────────────────────────┐
│  FASE 2: SPEC (Especificación Semántica + TypeUI)                   │
│  ───────────────────────────────────────                            │
│                                                                     │
│  Input: Proposal aprobada                                           │
│  Proceso:                                                           │
│    1. Escenarios Given/When/Then con keywords RFC 2119              │
│    2. Definir roles funcionales de colores                          │
│    3. VALIDACIÓN HICK'S LAW:                                        │
│       - Máximo 2 CTAs primarios visibles por sección                │
│       - T = b × log₂(n + 1) → decisión < 2s                         │
│       - Progressive disclosure para opciones avanzadas              │
│    4. VALIDACIÓN FITTS'S LAW:                                       │
│       - Targets táctiles ≥ 44x44px                                  │
│       - Targets puntero ≥ 24x24px                                   │
│       - Acciones frecuentes cerca del área de atención              │
│    5. VALIDACIÓN GESTALT:                                           │
│       - Proximidad: elementos relacionados ≤ 8px                    │
│       - Grupos separados ≥ 24px                                     │
│       - Semejanza: misma acción = mismo estilo                      │
│    6. Definir requisitos APCA para pares texto/fondo                │
│       - Body text (16px): Lc ≥ 75                                   │
│       - Large text (18pt+): Lc ≥ 60                                 │
│       - Icons/info: Lc ≥ 45                                         │
│                                                                     │
│  Output: `<feature>.feature` en `openspec/specs/`                   │
│  Agente: Design Strategist + TypeUI                                 │
│  Tool: `npx typeui.sh generate` (wizard interactivo)                │
│  UX Check: ¿Todas las leyes UX están declaradas en el spec?         │
└──────────────────────────┬──────────────────────────────────────────┘
                           ▼
┌─────────────────────────────────────────────────────────────────────┐
│  FASE 3: DESIGN (Arquitectura de Diseño)                            │
│  ──────────────────────────────────────                             │
│                                                                     │
│  Input: Specs aprobadas                                             │
│  Proceso:                                                           │
│    1. Actualizar DESIGN.md con nuevos tokens si aplica              │
│    2. Aplicar principios Gestalt en estructura visual:              │
│       - Proximidad, semejanza, continuidad, cierre, figura/fondo    │
│    3. Cognitive Load Design:                                        │
│       - Eliminar carga extraña (decoración redundante)              │
│       - Soportar carga germana (progressive disclosure)             │
│    4. Jerarquía tipográfica para escaneabilidad:                    │
│       - Headlines ≥ 3x tamaño del body                              │
│    5. Atomic Design structure:                                      │
│       - Átomos → Moléculas → Organismos → Templates → Páginas       │
│    6. Diagramas de secuencia para flujos complejos                  │
│    7. Documentar decisiones de arquitectura con rationale            │
│                                                                     │
│  Output: `design-<feature>.md` en `openspec/changes/`               │
│          DESIGN.md actualizado                                      │
│  Agente: Design Strategist + TypeUI                                 │
│  UX Check: ¿Gestalt aplicado? ¿Carga cognitiva minimizada?          │
└──────────────────────────┬──────────────────────────────────────────┘
                           ▼
┌─────────────────────────────────────────────────────────────────────┐
│  FASE 4: APPLY (Generación con Stitch MCP)                          │
│  ─────────────────────────────────────                              │
│                                                                     │
│  Input: DESIGN.md + design doc + tasks                              │
│  Proceso:                                                           │
│    1. Generar pantallas HTML/CSS con Stitch MCP                     │
│    2. ENFORCE: DESIGN.md reglas semánticas                          │
│    3. ENFORCE: Target sizes (Fitts's Law)                           │
│       - min-height: 44px para touch targets                         │
│       - min-width/height: 24px para pointer targets                 │
│    4. ENFORCE: APCA contrast thresholds                             │
│       - Validar cada par texto/fondo antes de generar               │
│    5. ENFORCE: Gestalt en layout                                    │
│       - Espaciado consistente entre grupos                          │
│       - Estilos compartidos para acciones similares                 │
│    6. ENFORCE: Atomic Design structure                              │
│    7. ENFORCE: Progressive disclosure                               │
│       - Solo info esencial visible inicialmente                     │
│       - Complejidad accesible bajo demanda                          │
│                                                                     │
│  Output: Screens HTML en `screens/`                                 │
│          Stitch Project actualizado                                 │
│  Agente: UI Architect                                               │
│  Tool: Stitch MCP, `stitch-design` skill                            │
│  UX Check: ¿HTML generado cumple target sizes y contraste?          │
└──────────────────────────┬──────────────────────────────────────────┘
                           ▼
┌─────────────────────────────────────────────────────────────────────┐
│  FASE 5: VERIFY (Validación UX + SDD)                               │
│  ──────────────────────────────────────                             │
│                                                                     │
│  Input: Screens generados + DESIGN.md + specs                       │
│  Proceso:                                                           │
│    1. Extraer tokens del HTML generado:                             │
│       `dembrandt <url-o-archivo> --save-output --design-md`         │
│    2. Comparar tokens extraídos vs DESIGN.md source of truth        │
│    3. VALIDAR APCA:                                                 │
│       - Instalar: `npm install --save-dev axe-core apca-check`      │
│       - Ejecutar validación de contraste en todos los pares         │
│    4. VALIDAR HICK'S LAW:                                           │
│       - Contar CTAs primarios visibles por sección ≤ 2              │
│    5. VALIDAR FITTS'S LAW:                                          │
│       - Medir todos los targets interactivos                        │
│       - Touch ≥ 44x44px, Pointer ≥ 24x24px                          │
│    6. VALIDAR GESTALT:                                              │
│       - Elementos relacionados agrupados (proximidad)               │
│       - Grupos visualmente distintos                                │
│       - Acciones mismas comparten estilo (semejanza)                │
│    7. Estimar SUS score basado en análisis de carga cognitiva       │
│    8. Comparar implementación contra cada escenario del spec        │
│                                                                     │
│  Output: `verify-<feature>.md` en `openspec/changes/`               │
│          Reporte de validación UX                                   │
│  Agente: Design Analyzer                                            │
│  Tools: dembrandt, apca-check                                       │
│  UX Check: ¿Todas las validaciones pasan?                           │
└──────────────────────────┬──────────────────────────────────────────┘
                           ▼
┌─────────────────────────────────────────────────────────────────────┐
│  FASE 6: ARCHIVE                                                    │
│  ───────────────────────────                                        │
│                                                                     │
│  Input: Todo verificado y aprobado                                  │
│  Proceso:                                                           │
│    1. DESIGN.md actualizado con nuevos/modificados tokens           │
│    2. Advertencia antes de deltas destructivos (eliminaciones)      │
│    3. Documentar resultados UX:                                     │
│       - Scores APCA por par de colores                              │
│       - Target sizes verificados                                    │
│       - Gestalt grouping checks                                     │
│    4. Before/after si cambios visuales significativos               │
│    5. Mover cambios a `openspec/changes/archive/`                   │
│                                                                     │
│  Output: Cambio archivado, DESIGN.md sincronizado                   │
│  Agente: Design Analyzer                                            │
│  UX Check: ¿Documentación UX completa en el archive?                │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Herramientas y sus Roles

### TypeUI (`npx typeui.sh`)
- **Rol:** Generar especificaciones semánticas de diseño
- **Cuándo:** Fases Spec y Design
- **Comandos:**
  - `generate` → Wizard interactivo para crear DESIGN.md
  - `update` → Actualizar specs existentes
  - `pull <slug>` → Descargar design system de registry público
  - `list` → Listar design systems disponibles
- **Por qué:** Traduce requisitos abstractos en lenguaje semántico que IA y humanos entienden

### Stitch MCP (`stitch-design` skill)
- **Rol:** Generar HTML/CSS funcional desde prompts semánticos
- **Cuándo:** Fase Apply
- **Por qué:** Convierte especificaciones narrativas en interfaces reales y funcionales

### Figma Context MCP (`npx figma-context-mcp`)
- **Rol:** Extraer estructura de wireframes y diseños de Figma
- **Cuándo:** Fase Discovery (wireframes) y Verify (comparar diseño final vs Figma)
- **Instalación:** `npm install -g figma-context-mcp`
- **Configuración:**
  - Crear token en figma.com → Settings → Personal Access Tokens
  - Agregar al `.env`: `FIGMA_ACCESS_TOKEN=figd_...`
  - Configurar MCP en `.gemini/settings.json`
- **Comandos clave:**
  - `npx figma-context-mcp` → Inicia servidor MCP en modo YAML
  - `npx figma-context-mcp --json` → Salida JSON para parsing programático
  - `npx figma-context-mcp --port 4000` → Puerto personalizado
  - `npx figma-context-mcp --skip-image-downloads` → Sin descargar imágenes
- **Por qué:** Extrae la estructura del wireframe (qué componentes hay, dónde están, jerarquía) sin depender de que el wireframe tenga diseño visual. El DESIGN.md luego aplica los tokens sobre esa estructura.
- **Uso con wireframes de baja fidelidad:**
  1. Crear wireframe en Figma con frames básicos y contenido placeholder
  2. Extraer estructura: `npx figma-context-mcp --json`
  3. Agent interpreta la estructura + aplica DESIGN.md
  4. Stitch genera HTML funcional con los tokens del design system

### dembrandt (`npx dembrandt`)
- **Rol:** Extraer design tokens de HTML/web existente
- **Cuándo:** Fase Verify (y Discovery si se analiza referencia externa)
- **Comandos clave:**
  - `dembrandt <url>` → Extracción básica
  - `--design-md` → Genera DESIGN.md
  - `--save-output` → Guarda JSON con tokens
  - `--pages <n>` → Analiza múltiples páginas
- **Por qué:** Verifica que lo generado coincide con lo especificado (source of truth)

### apca-check (StackExchange)
- **Rol:** Validar contraste de colores con algoritmo APCA
- **Cuándo:** Fase Verify
- **Instalación:** `npm install --save-dev axe-core apca-check`
- **Por qué:** APCA es más preciso que WCAG 2.1 para pantallas modernas (modo oscuro, colores saturados)
- **Uso programático:**
  ```js
  import axe from "axe-core";
  import { registerAPCACheck } from 'apca-check';

  registerAPCACheck('bronze'); // o 'silver' para más estricto

  // Desactivar WCAG 2.2 AA para evitar duplicados con APCA
  axe.configure({
      rules: [{ id: "color-contrast", enabled: false }]
  });

  axe.run(document, (err, results) => {
      if (err) throw err;
      console.log(results.violations); // Pares que fallan APCA
  });
  ```
- **Umbrales por defecto:**
  - **Bronze:** Texto legible mínimo (equivalente a WCAG AA)
  - **Silver:** Contraste mejorado (equivalente a WCAG AAA)
- **Umbrales personalizados:**
  ```js
  const customThreshold = (fontSize, fontWeight) => {
      // Texto grande o bold: menos contraste necesario
      const size = parseFloat(fontSize);
      const weight = parseFloat(fontWeight);
      return size >= 32 || weight > 700 ? 45 : 60;
  };
  registerAPCACheck('custom', customThreshold);
  ```

### axe-core (futuro)
- **Rol:** Auditoría completa de accesibilidad
- **Cuándo:** Fase Verify (integración futura)
- **Por qué:** Valida más que contraste: ARIA, navegación por teclado, semántica HTML

---

## Leyes UX de Referencia Rápida

### Hick's Law — Tiempo de Decisión
```
T = b × log₂(n + 1)
```
- **T**: Tiempo de decisión
- **n**: Número de opciones
- **b**: Constante empírica (~0.1-0.2 para tareas UI)
- **Regla práctica:** >7 opciones = fatiga de decisión. Usar progressive disclosure.

### Fitts's Law — Tiempo de Adquisición
```
MT = a + b × log₂(D/W + 1)
```
- **MT**: Tiempo de movimiento
- **D**: Distancia al objetivo
- **W**: Tamaño del objetivo
- **Índice de Dificultad:** ID = log₂(D/W + 1)
- **Regla práctica:** Botones importantes = grandes + cercanos. Esquinas = targets infinitos.

### Cognitive Load Theory (Sweller)
| Tipo | Causa | Solución |
|------|-------|----------|
| Intrínseca | Complejidad inherente de la tarea | Organizar, chunking |
| Extrínseca | Presentación confusa | Eliminar ruido visual, redundancia |
| Germana | Esfuerzo de aprendizaje profundo | Progressive disclosure, scaffolding |

### Gestalt Principles
| Ley | Efecto | Aplicación UI |
|-----|--------|---------------|
| Proximidad | Cercanos = mismo grupo | Forms: label + input ≤ 8px |
| Semejanza | Iguales = misma función | CTAs mismos = mismo color |
| Continuidad | Ojo sigue caminos suaves | Flujos de navegación |
| Cierre | Mente completa formas | Iconos, progress bars |
| Figura/Fondo | Enfoque vs contexto | Cards elevated, shadows |

---

## Checklist de Validación UX (pre-merge)

- [ ] **Hick's Law:** Máximo 2 CTAs primarios visibles por sección
- [ ] **Fitts's Law:** Todos los targets touch ≥ 44x44px, pointer ≥ 24x24px
- [ ] **Gestalt Proximidad:** Elementos relacionados agrupados visualmente
- [ ] **Gestalt Semejanza:** Acciones iguales comparten estilo
- [ ] **APCA Body Text:** Lc ≥ 75 para texto de 16px
- [ ] **APCA Large Text:** Lc ≥ 60 para texto ≥ 18pt
- [ ] **APCA Icons:** Lc ≥ 45
- [ ] **Cognitive Load:** Sin decoración redundante que compita con la tarea
- [ ] **Progressive Disclosure:** Complejidad revelada bajo demanda
- [ ] **Atomic Design:** Componentes organizados en niveles atómicos
- [ ] **ISO 9241-210:** Cada decisión traza a contexto de usuario

---

## Replicar este Setup en Otro Equipo

```bash
# 1. Inicializar proyecto Node (si no existe)
npm init -y

# 2. Instalar herramientas de validación UX
npm install --save-dev axe-core apca-check

# 3. Instalar herramientas de extracción y generación
npm install -g dembrandt
npm install -g figma-context-mcp
# O usar sin instalar: npx dembrandt <url> / npx figma-context-mcp

# 4. Configurar tokens en .env
echo "STITCH_API_KEY=<tu-key>" >> .env
echo "FIGMA_ACCESS_TOKEN=figd_<tu-token>" >> .env

# 5. Inicializar SDD (si no existe)
npx agent-teams-lite init

# 6. Instalar skills de Stitch
# Copiar .agents/skills/ al nuevo proyecto
# O clonar desde el repo original

# 7. Configurar MCP servers
# Configurar .gemini/settings.json con Stitch + Figma MCP

# 8. Copiar archivos de configuración base
cp openspec/config.yaml <nuevo-proyecto>/openspec/
cp agents.md <nuevo-proyecto>/
# Generar DESIGN.md con TypeUI o copiar uno existente
npx typeui.sh generate
```

---

## Métricas de Éxito

| Métrica | Target | Cómo medir |
|---------|--------|------------|
| SUS Score | ≥ 80 (excelente) | Cuestionario post-test |
| APCA Pass Rate | 100% pares texto/fondo | apca-check |
| Hick's Law Compliance | 0 violaciones | Conteo manual de CTAs |
| Fitts's Law Compliance | 0 violaciones | Medición de target sizes |
| Gestalt Compliance | 0 violaciones | Review visual de grouping |
| Cognitive Load | Usuario completa tarea sin confusión | User testing |
| DESIGN.md Sync | 0 inconsistencias con Stitch | dembrandt extraction diff |
