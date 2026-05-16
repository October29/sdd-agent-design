# SDD-Agent-Desing

Workspace de **Spec-Driven Development (SDD)** para crear experiencias enterprise de IA y software cloud-native. Combina un sistema de agentes especializados con MCPs para Figma, Stitch, Blender y HuggingFace.

---

## Instalación

Para una instalación completa y segura, ejecuta el script de setup:

```bash
chmod +x setup.sh
./setup.sh
```

El script:
1. Valida dependencias (Node.js, Python 3).
2. Instala dependencias de Node en el root y en todos los MCP servers.
3. Configura un entorno virtual de Python limpio (`.venv`).
4. Organiza artefactos sueltos en sus carpetas correspondientes.
5. Crea un archivo `.env` de plantilla si no existe.

---

## Estructura del Proyecto

```
sdd-agent-desing/
├── setup.sh                    ← Script de instalación profesional
├── sdd-auto                    ← Entry point: lanza el flujo SDD
├── DESIGN.md                   ← Source of Truth: Semantic Engineering Framework
├── openspec/                   ← Artefactos SDD (Specs, Changes, Archive)
├── .agents/skills/             ← 26+ skills especializados
├── .agents/dominios/           ← 5 dominios de subagentes (Orchestrator, UI/UX, etc.)
├── artifacts/                  ← Artefactos generados por el programa
│   ├── html/                   ← Páginas HTML generadas
│   └── 3d/                     ← Modelos Blender, scripts python y renders
├── docs/                       ← Documentación y activos de diseño
│   ├── assets/                 ← Diagramas y recursos visuales
│   └── design-systems/         ← Vaults de diseño (Sapphire, Emerald, etc.)
├── screens/                    ← Wireframes y prototipos interactivos
├── scripts/                    ← Scripts de utilidad (JS/Bash)
└── [mcp-servers]/              ← Servidores MCP (Stitch, HF, Figma, Blender)
```

---

## MCPs Disponibles

| MCP | Herramientas | Config |
|-----|-------------|--------|
| **Stitch** | Generación de UI, edición de diseños | `STITCH_API_KEY` en `.env` |
| **Figma** | Lectura de archivos y frames | `FIGMA_ACCESS_TOKEN` en `.env` |
| **Blender** | Modelado 3D via Python bridge | Puerto 9876 (Blender debe estar activo) |
| **HuggingFace** | `list_models`, `text_generation`, `get_model_info` | `HF_TOKEN` en `.env` |

### Optimización de Figma (evitar lentitud)

Antes de pedir al agente que analice un archivo completo de Figma:

```bash
node scripts/figma-fast-scan.js <FILE_KEY>
```

Devuelve IDs de páginas y frames sin descargar todo el archivo.

---

## Flujo SDD Completo

```
sdd-init → sdd-explore → sdd-propose → sdd-spec → sdd-design → sdd-tasks → sdd-apply → sdd-verify → sdd-archive
```

Ver `docs/AGENTS.md` para el índice completo de skills y sus triggers.

---

## Variables de Entorno

Copia `.env.example` como `.env` y completa los valores:

```bash
STITCH_API_KEY=...
FIGMA_ACCESS_TOKEN=...
OPENROUTER_API_KEY=...
HF_TOKEN=...            # huggingface.co/settings/tokens
```

> `.env` está en `.gitignore` — nunca se versiona.

---

## Sistema de Diseño (Multi-Tema)

`DESIGN.md` en la raíz es el **Source of Truth** del Semantic Engineering Framework. Contiene reglas de ingeniería estética (APCA, Tonal Stacking, Geometría Semántica) y un token template para cualquier proyecto nuevo.

Vaults de diseño disponibles en `docs/design-systems/`. Para activar uno:

```bash
# Script de utilidad
bash scripts/set-theme.sh sapphire-vault
# O manualmente:
cp docs/design-systems/sapphire-vault.md DESIGN.md
```

---

## Portabilidad

Para mover el workspace a otro equipo:

```bash
# Origen: excluye node_modules
tar -czvf sdd-agent-desing.tar.gz --exclude='node_modules' --exclude='.venv' sdd-agent-desing/

# Destino: restaurar dependencias
npm install
cd hf-mcp-server && npm install
```
