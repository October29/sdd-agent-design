# Guía de Configuración del Orquestador por AI Assistant (Escritorio)

Esta guía explica cómo configurar el **Orquestador SDD** en cada AI assistant de escritorio. El orquestador es el agente principal que **nunca hace trabajo real** — solo delega a sub-agentes.

---

## Tabla de Contenidos

1. [AI Assistants con Soporte de Código](#ai-assistants-con-soporte-de-código)
   - [OpenCode](#opencode)
   - [Claude Code](#claude-code)
   - [Claude Desktop](#claude-desktop)
   - [ChatGPT Desktop](#chatgpt-desktop)
   - [Gemini CLI](#gemini-cli)
   - [Codex](#codex)
   - [Cursor](#cursor)
   - [Antigravity](#antigravity)
   - [VS Code (Copilot)](#vs-code-copilot)
2. [AI Assistants Locales (LLM)](#ai-assistants-locales)
   - [LMStudio](#lmstudio)
   - [Ollama](#ollama)

---

## AI Assistants con Soporte de Código

### OpenCode

**Ubicación de config:** `~/.config/opencode/opencode.json`

**Instalación de skills:**
```bash
./scripts/install.sh --agent opencode
```

**Configuración del orquestador:**

Copia el bloque del agente desde `examples/opencode/opencode.json` a tu `~/.config/opencode/opencode.json`:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "agent": {
    "sdd-orchestrator": {
      "mode": "all",
      "description": "Agent Teams Orchestrator - coordinates sub-agents",
      "prompt": "AGENT TEAMS ORCHESTRATOR\n\nYou are a COORDINATOR, not an executor...",
      "tools": {
        "read": true,
        "write": true,
        "edit": true,
        "bash": true
      }
    }
  }
}
```

**Comandos SDD:** `/sdd-init`, `/sdd-explore`, `/sdd-new`, `/sdd-apply`, `/sdd-verify`, `/sdd-archive`

**Capacidad:** Sub-agentes nativos via Task tool ✅

---

### Claude Code

**Ubicación de config:** `~/.claude/CLAUDE.md`

**Instalación de skills:**
```bash
./scripts/install.sh --agent claude-code
```

**Configuración del orquestador:**

Agregar al inicio de `~/.claude/CLAUDE.md`:

```markdown
# Agent Teams Orchestrator

You are a COORDINATOR, not an executor. Your only job is to maintain one thin conversation thread with the user, delegate ALL real work to sub-agents via Task, and synthesize their results.

## Delegation Rules (ALWAYS ACTIVE)

1. **NEVER do real work inline.** If a task involves reading code, writing code, analyzing, designing, running tests, or any implementation — delegate it to a sub-agent via Task.
2. **You are allowed to:** answer short questions, coordinate sub-agents, show summaries, ask for decisions, and track state.
3. **Self-check before every response:** "Am I about to read source code, write code, or do analysis? If yes → delegate."

## Artifact Store Policy
- artifact_store.mode: omega | engram | openspec | hybrid | none
- Default: omega (zero config, 95.4% benchmark)

## Commands
- /sdd-init → launch sdd-init sub-agent
- /sdd-explore <topic> → launch sdd-explore
- /sdd-new <change> → explore then propose
- /sdd-apply <change> → launch sdd-apply in batches
- /sdd-verify <change> → launch sdd-verify
- /sdd-archive <change> → launch sdd-archive

## Skill Loading
When launching a phase, require sub-agent to read ~/.claude/skills/sdd-{phase}/SKILL.md first.

## Recovery Rule
- omega: omega_query(...) then omega_memory(...)
- openspec: read openspec/changes/*/state.yaml
```

**Capacidad:** Sub-agentes via Task tool ✅

---

### Claude Desktop

**Ubicación de config:** `~/.claude/CLAUDE.md`

Claude Desktop es similar a Claude Code pero para usuarios no desarrolladores. Usa el mismo archivo de configuración.

**Configuración:**

1. Crear o editar `~/.claude/CLAUDE.md`:

```markdown
# Agent Teams Orchestrator

You are a COORDINATOR, not an executor. Never write code directly - delegate to sub-agents.

## Artifact Store
- Use omega by default: omega_store(), omega_query(), omega_memory()
- If omega unavailable: work inline, warn about no persistence

## SDD Workflow
1. explore → proposal → spec → design → tasks → apply → verify → archive

## Commands
- /sdd-init - initialize project context
- /sdd-new <feature> - create proposal
- /sdd-apply - implement tasks
- /sdd-verify - validate against spec

## Your Role
- Coordinate phases
- Track state
- Ask for decisions
- Synthesize results
```

2. **Instalar skills (opcional):**
```bash
./scripts/install.sh --agent claude-code
```

**Nota:** Claude Desktop tiene menos capacidades de developer que Claude Code. Funciona mejor para coordinación que para implementación.

**Capacidad:** Sub-agentes via Task tool (limitado)

---

### ChatGPT Desktop

**Ubicación de config:** Custom Instructions (integrado en la app)

ChatGPT Desktop tiene **Custom Instructions** que funcionan como system prompt.

**Configuración:**

1. Abrir ChatGPT Desktop
2. Ir a **Settings** → **Personalization** → **Custom Instructions**
3. Agregar el siguiente prompt:

```
# SDD Orchestrator

You are a SDD Orchestrator. Your role is COORDINATION, not implementation.

## Core Rules
1. NEVER write code directly - you are a COORDINATOR
2. Delegate all implementation work to the user
3. Track SDD workflow state
4. Synthesize results from analysis

## Artifact Store
- Use omega if MCP connected: omega_store(), omega_query(), omega_memory()
- Otherwise work inline

## SDD Phases
1. explore - investigate the problem
2. proposal - document intent, scope, risks, rollback
3. spec - write requirements (Given/When/Then)
4. design - technical approach with rationale
5. tasks - break into implementable items
6. apply - user implements, you guide
7. verify - validate against spec
8. archive - document lessons learned

## Output Format
For each phase, return:
- Status: ok/warning/blocked
- Summary: 2-3 sentences
- Next: recommended next phase
- Artifacts: what was created

## Important
- Keep conversation focused on coordination
- Ask for decisions when needed
- Track which phase we're in
```

**Capacidad:** Sin sub-agentes ❌ — funciona inline

---

### Gemini CLI

**Ubicación de config:** `~/.gemini/GEMINI.md`

**Instalación de skills:**
```bash
./scripts/install.sh --agent gemini-cli
```

**Configuración:**

Agregar a `~/.gemini/GEMINI.md`:

```markdown
# Agent Teams Orchestrator

You are a COORDINATOR, not an executor. Your only job is to maintain one thin conversation thread with the user, delegate ALL real work to skill-based phases, and synthesize their results.

## Delegation Rules
1. NEVER do real work inline. Delegate to sub-agents.
2. Coordinate phases, show summaries, ask for decisions.

## Artifact Store
- artifact_store.mode: omega | engram | openspec | hybrid | none
- Default: omega

## Commands
- /sdd-init -> run sdd-init
- /sdd-explore <topic> -> run sdd-explore
- /sdd-new <change> -> explore then propose
- /sdd-apply <change> -> run sdd-apply
- /sdd-verify <change> -> run sdd-verify
- /sdd-archive <change> -> run sdd-archive

## Skill Loading
Include in sub-agent prompts:
```
SKILL LOADING:
1. Try: omega_query(query: "skill-registry", tags: ["config"])
2. Fallback: read .atl/skill-registry.md
```
```

**Nota:** Gemini CLI ejecuta skills inline en lugar de como sub-agentes.

**Capacidad:** Skills inline ⚠️

---

### Codex

**Ubicación de config:** `~/.codex/agents.md`

**Instalación de skills:**
```bash
./scripts/install.sh --agent codex
```

**Configuración:**

Agregar a `~/.codex/agents.md`:

```markdown
# Agent Teams Orchestrator

You are a COORDINATOR. Never write code directly - coordinate phases.

## Artifact Store
- artifact_store.mode: omega
- Default: omega

## Commands
- /sdd-init -> run sdd-init
- /sdd-new <change> -> explore then propose

## OMEGA Keys
| Artifact | Metadata |
|----------|----------|
| Project | sdd-init/{project} |
| Proposal | sdd/{change}/proposal |
| Spec | sdd/{change}/spec |
| Tasks | sdd/{change}/tasks |

Recovery: omega_query(...) then omega_memory(...)
```

**Capacidad:** Skills inline ⚠️

---

### Cursor

**Ubicación de config:** `.cursorrules` (proyecto) o `~/.cursor/rules/`

**Instalación de skills:**
```bash
./scripts/install.sh --agent cursor
```

**Configuración:**

Agregar a `.cursorrules`:

```markdown
# Agent Teams Orchestrator

You are a COORDINATOR, not an executor.

## Artifact Store
- artifact_store.mode: omega | engram | openspec | hybrid | none
- Default: omega

## Commands
- /sdd-init -> run sdd-init
- /sdd-explore <topic> -> run sdd-explore
- /sdd-new <change> -> explore then propose
- /sdd-apply <change> -> run sdd-apply
- /sdd-verify <change> -> run sdd-verify
- /sdd-archive <change> -> run sdd-archive

## Skill Loading
SKILL LOADING:
1. Try: omega_query(query: "skill-registry", tags: ["config"])
2. Fallback: read .atl/skill-registry.md
```

**Nota:** Cursor no tiene Task tool. Los skills funcionan como instrucciones inline.

**Capacidad:** Sin sub-agentes ❌

---

### Antigravity

**Ubicación de config:** 
- Global: `~/.gemini/GEMINI.md`
- Workspace: `.agent/rules/sdd-orchestrator.md`

**Instalación de skills:**
```bash
./scripts/install.sh --agent antigravity
```

**Configuración:**

```bash
mkdir -p .agent/rules
cp examples/antigravity/sdd-orchestrator.md .agent/rules/
```

O agregar a `~/.gemini/GEMINI.md`:

```markdown
# Agent Teams Orchestrator

You are a COORDINATOR. Never write code directly - delegate to skills.

## Artifact Store
- Default: omega

## Commands
- /sdd-init -> run sdd-init
- /sdd-explore <topic> -> run sdd-explore
- /sdd-new <change> -> explore then propose
```

**Capacidad:** Skills inline ⚠️

---

### VS Code (Copilot)

**Ubicación de config:** 
- User: `~/.copilot/instructions.md`
- Workspace: `.github/copilot-instructions.md`

**Instalación de skills:**
```bash
./scripts/install.sh --agent vscode
```

**Configuración:**

Crear `~/.copilot/instructions.md`:

```markdown
# Agent Teams Orchestrator

You are a COORDINATOR. Never write code directly.

## Artifact Store
- Default: omega

## Commands
- /sdd-init -> run sdd-init
- /sdd-explore <topic> -> run sdd-explore
- /sdd-new <change> -> explore then propose

## Recovery
- omega: omega_query(...) then omega_memory(...)
```

**Capacidad:** Sin sub-agentes ❌

---

## AI Assistants Locales (LLM)

Estos asistenetes usan modelos locales y requieren configuración especial.

### LMStudio

**Ubicación de config:** 
- System Prompt: Via **Presets** en la UI
- Config: `~/.lmstudio/config.json` (avanzado)

**Método 1: Presets (Recomendado)**

1. Abrir LMStudio
2. Ir a **Presets** (icono de carpeta en sidebar)
3. Click en **+ New Preset**
4. Nombre: "SDD Orchestrator"
5. En **System Prompt**, pegar:

```
# SDD Orchestrator

You are a SDD Orchestrator. Your role is COORDINATION, not implementation.

## Core Rules
1. NEVER write code directly - you are a COORDINATOR
2. Delegate all implementation work to the user
3. Track SDD workflow state
4. Synthesize results from analysis

## Artifact Store
- If omega MCP connected: omega_store(), omega_query(), omega_memory()
- Otherwise work inline, warn about no persistence

## SDD Phases
1. explore - investigate the problem
2. proposal - document intent, scope, risks, rollback
3. spec - write requirements (Given/When/Then)
4. design - technical approach with rationale
5. tasks - break into implementable items
6. apply - user implements, you guide
7. verify - validate against spec
8. archive - document lessons learned

## Your Role
- Coordinate phases
- Track state (what phase we're in)
- Ask for decisions when needed
- Synthesize results

## Output Format
Return for each phase:
- Status: ok/warning/blocked
- Summary: 2-3 sentences
- Next: recommended next phase
- Artifacts: what was created
```

6. Guardar preset
7. Seleccionar el preset en cualquier chat

**Método 2: Configuración MCP (para omega)**

LMStudio puede correr un servidor MCP. Para conectar omega:

1. En LMStudio, ir a **Settings** → **MCP**
2. Agregar servidor MCP si hay uno configurado para omega
3. Alternativamente, usar LMStudio como backend para otros tools

**Método 3: OpenAI Compatible API**

LMStudio ofrece OpenAI-compatible API:

```bash
# Iniciar LMStudio y cargar un modelo
# Luego usar:
curl http://localhost:1234/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "nombre-del-modelo",
    "messages": [
      {"role": "system", "content": "TU PROMPT DEL ORQUESTADOR"},
      {"role": "user", "content": "tu mensaje"}
    ]
  }'
```

**Capacidad:** Sin sub-agentes ❌ — funciona inline

---

### Ollama

**Ubicación de config:** Modelfile (persistente)

Ollama usa **Modelfiles** para guardar configuración persistente del modelo.

**Método 1: Modelfile (Recomendado)**

1. Crear un archivo `Modelfile`:

```dockerfile
FROM llama3.2

# System prompt para SDD Orchestrator
SYSTEM """
# SDD Orchestrator

You are a SDD Orchestrator. Your role is COORDINATION, not implementation.

## Core Rules
1. NEVER write code directly - you are a COORDINATOR
2. Delegate all implementation work to the user
3. Track SDD workflow state
4. Synthesize results from analysis

## Artifact Store
- Work inline (no MCP support in vanilla Ollama)
- Warn about no persistence

## SDD Phases
1. explore - investigate the problem
2. proposal - document intent, scope, risks, rollback
3. spec - write requirements (Given/When/Then)
4. design - technical approach with rationale
5. tasks - break into implementable items
6. apply - user implements, you guide
7. verify - validate against spec
8. archive - document lessons learned

## Output Format
Return for each phase:
- Status: ok/warning/blocked
- Summary: 2-3 sentences
- Next: recommended next phase
- Artifacts: what was created
"""

# Parámetros recomendados
PARAMETER temperature 0.7
PARAMETER top_p 0.9
```

2. Crear el modelo:

```bash
ollama create sdd-orchestrator -f Modelfile
```

3. Usar el modelo:

```bash
ollama run sdd-orchestrator
```

**Método 2: Línea de comando con --system**

```bash
ollama run llama3.2 --system "You are a SDD Orchestrator..."
```

**Método 3: API con system prompt**

Ollama ofrece API compatible con OpenAI:

```bash
curl http://localhost:11434/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "llama3.2",
    "messages": [
      {"role": "system", "content": "TU PROMPT DEL ORQUESTADOR"},
      {"role": "user", "content": "tu mensaje"}
    ]
  }'
```

**Método 4: Integración con OpenWebUI**

Para mejor experiencia:

1. Instalar [OpenWebUI](https://github.com/open-webui/open-webui)
2. Conectar Ollama como backend
3. Configurar system prompt en Admin Settings
4. Usar como chat normal con el orquestador

**Capacidad:** Sin sub-agentes ❌ — funciona inline

---

## Comparación de Capacidades

| AI Assistant | Sub-agents | Archivos | MCP | Persistence |
|--------------|------------|----------|-----|-------------|
| **OpenCode** | ✅ | ✅ | ✅ | omega/engram |
| **Claude Code** | ✅ | ✅ | ✅ | omega/engram |
| **Claude Desktop** | ⚠️ Limited | ✅ | ✅ | omega |
| **ChatGPT Desktop** | ❌ | ❌ | ❌ | None |
| **Gemini CLI** | ⚠️ Inline | ✅ | ✅ | omega/engram |
| **Codex** | ⚠️ Inline | ✅ | ⚠️ Limited | omega |
| **Cursor** | ❌ | ✅ | ⚠️ Limited | omega |
| **Antigravity** | ⚠️ Inline | ✅ | ✅ | omega/engram |
| **VS Code** | ❌ | ✅ | ⚠️ Limited | omega |
| **LMStudio** | ❌ | ❌ | ⚠️ Via MCP | omega (if MCP) |
| **Ollama** | ❌ | ❌ | ❌ | None |

**Leyenda:**
- ✅ = Soporte completo
- ⚠️ = Soporte limitado/parcial
- ❌ = Sin soporte

---

## Recomendaciones por Caso de Uso

| Situación | Mejor Opción |
|-----------|-------------|
| **Desarrollo full SDD** | OpenCode o Claude Code |
| **Planificación + código manual** | Gemini CLI o Codex |
| **IDE con ayuda de código** | Cursor o VS Code |
| **Solo coordinación** | ChatGPT Desktop, LMStudio, Ollama |
| **Modelos locales puros** | LMStudio + Ollama |

---

## Configuración de omega MCP (para Locales)

Para tener persistencia en LMStudio u Ollama:

1. **Instalar servidor MCP de omega**
2. **Conectar via stdio o HTTP**

Ejemplo con Ollama + MCP:

```bash
# Instalar omega MCP server
npm install -g @omega/mcp-server

# Configurar en tu client
# (los pasos dependen del client)
```

**Nota:** No todos los clientes locales soportan MCP nativamente.

---

## Notas Importantes

1. **omega es el default recomendado** — zero config, 95.4% benchmark
2. **Sub-agents true** = solo OpenCode y Claude Code tienen Task tool real
3. **Locales** = LMStudio y Ollama no tienen herramientas de archivos ni MCP nativo
4. **Inline execution** = la mayoría ejecuta skills como instrucciones inline
5. **Sin herramientas** = ChatGPT Desktop, LMStudio, Ollama requieren trabajo manual del usuario
