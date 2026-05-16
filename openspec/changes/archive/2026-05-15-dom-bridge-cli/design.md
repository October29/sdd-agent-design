# Design: dom-bridge-cli

## Technical Approach
Implementación de un sistema tripartito (Extensión, Servidor, CLI) utilizando tecnologías nativas para garantizar máxima ligereza y cero dependencias externas. El flujo se centra en la captura reactiva del DOM y su inyección como pre-contexto en herramientas de IA.

## Architecture Decisions

| Decisión | Elección | Razón |
|----------|----------|-------|
| **Comunicación** | HTTP Localhost (7070) | Estándar, fácil de implementar en Node nativo y accesible desde extensiones Firefox. |
| **Persistencia** | `~/.bridge/context.md` | El uso de archivos en disco permite que cualquier herramienta CLI (Bash, Python, etc.) acceda al contexto sin depender de una API activa durante la ejecución. |
| **Formato** | Markdown Estructurado | Optimizado para el consumo por LLMs; mantiene semántica básica (links, títulos) sin el ruido del HTML. |
| **Servidor** | Node.js Nativo | Minimiza el tiempo de arranque y elimina la necesidad de `npm install`, alineándose con la filosofía de CachyOS. |

## Data Flow
```
[Firefox Tab] --(Alt+Shift+C)--> [Content Script]
      │                                │
      │ (POST /capture {json})         │
      └───────────────────────────────→▼
                                [Bridge Server]
                                       │
      ┌────────────────────────────────┤
      ▼                                ▼
[~/.bridge/history/]           [~/.bridge/context.md]
                                       │
                                       │ (cat context.md)
                                       ▼
                             [CLI Wrapper (Gemini)]
```

## File Changes
| File | Action | Description |
|------|--------|-------------|
| `dom-bridge-cli/extension/manifest.json` | Create | Definición de permisos V3 y atajos. |
| `dom-bridge-cli/extension/content_script.js` | Create | Lógica de extracción de DOM/Selección. |
| `dom-bridge-cli/server/bridge-server.js` | Create | Servidor HTTP nativo y pipeline de limpieza. |
| `dom-bridge-cli/cli/bridge-gemini` | Create | Script Bash para inyectar contexto en Gemini CLI. |
| `dom-bridge-cli/install.sh` | Create | Script de instalación y setup de systemd. |

## Interfaces / Contracts

### Payload JSON (POST /capture)
```json
{
  "url": "string",
  "title": "string",
  "timestamp": "ISO8601",
  "content": "string (texto limpio)",
  "selection_only": "boolean"
}
```

### Formato Contexto (Markdown)
```markdown
> [!IMPORTANT]
> Contexto capturado de: [Title](URL)
> Fecha: Timestamp

---
CONTENIDO EXTRAÍDO...
```

## Testing Strategy
- **Manual E2E**: Capturar desde `claude.ai` y verificar que `bridge-gemini "resume"` reciba el contenido.
- **Unit (Server)**: Scripts de prueba con `curl` para validar los endpoints `/capture`, `/status` y `/context`.
- **Unit (Ext)**: Inyectar el `content_script` en una página local de prueba y validar la extracción de `innerText`.

## Open Questions
- [ ] ¿Deberíamos soportar compresión si el DOM es extremadamente grande (>1MB)? (Decisión inicial: No, los LLMs tienen límites de tokens similares).
- [ ] ¿Soportar Chrome/Chromium en el futuro? (Decisión inicial: Solo Firefox como especificado).
