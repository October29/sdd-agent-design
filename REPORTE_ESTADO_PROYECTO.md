# Informe de Revisión del Proyecto: SDD-Agent-Design

## 1. Resumen Ejecutivo
El proyecto **SDD-Agent-Design** presenta una arquitectura altamente sofisticada basada en **Spec-Driven Development (SDD)** y **Design Thinking (DT)**. La documentación es exhaustiva y los procesos están bien definidos. Sin embargo, existen fallos críticos en la conectividad de herramientas clave (MCPs) y áreas de mejora en la portabilidad y el script de instalación.

---

## 2. Estado del Proyecto (Tool Health Check)

Se realizó una verificación de salud de las herramientas (T0):

| Herramienta | Estado | Observaciones |
|-------------|--------|---------------|
| **Stitch MCP** | ❌ FAIL | Error HTTP 404. Posible API Key inválida o servidor mal configurado. |
| **Blender MCP** | ❌ FAIL | Bridge no detectado. Requiere que Blender esté abierto con el addon MCP activo. |
| **HuggingFace MCP** | ✅ OK | Funciona correctamente (Llama-3.1 detectado). |
| **Figma MCP** | ⚠️ UNKNOWN | Servidor presente, pero no se ha verificado conexión activa. |

---

## 3. Revisión de Estructura de Carpetas

La estructura es lógica y sigue el estándar de "Agentes Teams Lite":

- **`.agents/skills/`**: Contiene la lógica de los 38+ skills identificados. Es el corazón del sistema.
- **`.agents/dominios/`**: Define los límites arquitectónicos del sistema.
- **`.atl/skill-registry.md`**: Registro consolidado para la resolución de skills por parte de los agentes.
- **`openspec/`**: Almacena las especificaciones y el historial de cambios (Audit Trail).
- **`screens/`**: Repositorio de pantallas generadas.
- **`artifacts/`**: Destino de limpieza para archivos temporales y assets 3D.
- **`scripts/`**: Utilidades para auditoría de accesibilidad, compresión de prompts y gestión de MCPs.

**Observación:** Existe una dependencia "frágil" entre MCPs (`blender-mcp-server` y `figma-mcp-server` usan symlinks a `node_modules` de `stitch-mcp-server`). Esto dificulta la portabilidad si se mueve una carpeta sin la otra.

---

## 4. Subagentes y Skills

### Subagentes Principales:
1.  **`codebase_investigator`**: Análisis profundo y mapeo arquitectónico.
2.  **`cli_help`**: Soporte sobre el uso de Gemini CLI.
3.  **`generalist`**: Tareas de propósito general y procesamiento por lotes.

### Skills Destacados (38 en total):
- **Pipeline SDD**: `sdd-explore`, `sdd-spec`, `sdd-design`, `sdd-apply`, `sdd-verify`, `sdd-archive`.
- **UI/UX & Design**: `stitch-design`, `gen-ui`, `impeccable`, `emil-kowalski`, `clean`.
- **Accesibilidad**: `a11y-architect`, `a11y-audit`.
- **Calidad**: `judgment-day` (revisión adversarial), `go-testing`.
- **Utilidades**: `skill-creator`, `prompt-optimizer`, `artifact-janitor`.

---

## 5. Revisión de `setup.sh` (Instalación y Portabilidad)

### Fortalezas:
- Crea la estructura de carpetas necesaria.
- Gestiona el entorno virtual de Python.
- Configura un `.env` base.

### Falencias detectadas:
1.  **Instalación Incompleta**: No instala dependencias para `blender-mcp-server` ni `figma-mcp-server`.
2.  **Limpieza Agresiva**: Mueve indiscriminadamente todos los `.html` a `artifacts/html/`, lo que puede romper la organización en `screens/`.
3.  **Falta de Validación**: No verifica si las API keys en `.env` son válidas (causa de fallos en Stitch).
4.  **Dependencias de Sistema**: No verifica herramientas externas como `ffmpeg`, `ollama` o `blender` (aunque sea en el PATH).

---

## 6. Hallazgos y Oportunidades de Mejora

1.  **Robustez de MCPs**: Los servidores deberían tener sus propios `package.json` reales en lugar de symlinks para evitar errores de portabilidad.
2.  **Script de "Despertar"**: Sería útil un script `./scripts/wake-mcps.sh` que intente levantar los servidores locales antes de iniciar un flujo.
3.  **Validación de .env**: Mejorar `setup.sh` para pedir las keys si no existen o validarlas contra los endpoints de los MCPs.
4.  **Centralización de Logs**: Los errores de Blender se guardan en `blender_error.log`, pero otros MCPs no tienen un sistema de log centralizado visible para el desarrollador.
5.  **Sincronización del Registro**: El `skill-registry.md` debe ser actualizado automáticamente cuando se añade un nuevo skill para evitar discrepancias.

---

## 7. Plan de Acción Recomendado

1.  **Reparar Conectividad**: Investigar el error 404 de Stitch y asegurar que el bridge de Blender esté configurado correctamente en el entorno de ejecución.
2.  **Optimizar `setup.sh`**:
    - Añadir bucle de instalación para todos los servidores MCP.
    - Hacer que el movimiento de archivos sea selectivo o basado en una lista blanca.
    - Añadir verificación de salud al final del script.
3.  **Documentación**: Actualizar `README.md` con los pasos específicos para levantar el bridge de Blender.
4.  **Refactor de Dependencias**: Eliminar symlinks en MCPs y usar un `package.json` por servidor o un monorepo real con `npm workspaces`.

## 8. Estado Actual (Post-Mejoras) - 11 de Mayo, 2026

Se han aplicado con éxito las siguientes mejoras de ingeniería:

1.  **Desacoplamiento de MCPs**: Se han eliminado los symlinks frágiles. Cada servidor (`blender`, `figma`, `hf`, `stitch`) ahora tiene su propio `package.json` y dependencias independientes.
2.  **Instalación Robusta**: `setup.sh` ahora detecta e instala dependencias en todos los subdirectorios de servidores automáticamente.
3.  **Seguridad de Artifacts**: El proceso de limpieza ahora es selectivo y no afecta a archivos críticos o carpetas de trabajo como `screens/`.
4.  **Utilidades de Desarrollo**: Se ha creado `./scripts/wake-mcps.sh` para validar y preparar el entorno de los servidores MCP.
5.  **Verificación de Sistema**: El instalador ahora advierte sobre dependencias de sistema faltantes (`blender`, `ffmpeg`) sin detener el proceso.

---
*Informe actualizado tras la ejecución de mejoras técnicas.*
