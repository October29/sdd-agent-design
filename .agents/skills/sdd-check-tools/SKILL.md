---
name: sdd-check-tools
description: >
  Verifica la salud y conexión de los MCPs (Stitch, Blender, Figma, HF).
  Trigger: Al inicio de cualquier flujo sdd-dt-flow (T0).
license: MIT
metadata:
  author: gentleman-programming
  version: "1.0"
---

## AUTO-EXECUTE

Debes ejecutar esta verificación antes de prometer cualquier resultado al usuario.

## Purpose

Asegurar que las herramientas necesarias para el flujo (especialmente Stitch para generación de UI y Blender para 3D) están operativas. Si una herramienta falla, debes reportarlo y buscar una solución técnica (ej: verificar procesos locales) antes de continuar.

## Verification Steps

### 1. Check Stitch MCP
- Ejecuta `mcp_stitch_list_projects`.
- Si falla: Verifica si el servidor `stitch-mcp-server` está corriendo. Reporta "STITCH_OFFLINE".

### 2. Check Blender MCP
- Ejecuta `mcp_blender_check_blender_connection`.
- Si falla: Reporta "BLENDER_OFFLINE".

### 3. Check HuggingFace MCP
- Ejecuta una búsqueda simple con `mcp_huggingface_list_models`.
- Si falla: Reporta "HF_OFFLINE".

## Health Report Format

```markdown
### Tool Health Check (T0)
| Tool | Status | Action Required |
|------|--------|-----------------|
| Stitch | {OK / FAIL} | {None / Restarting...} |
| Blender | {OK / FAIL} | {None / Check Blender App} |
| HuggingFace | {OK / FAIL} | {None / Check API Key} |
```

## Rules
- Si una herramienta crítica (Stitch) está caída, intenta ver si puedes levantar el proceso usando `run_shell_command` en el directorio del servidor correspondiente.
- No procedas a T5 (Apply) si no has verificado las herramientas en T0.
