# Agent Skills Index

When working on this project, load the relevant skill(s) **BEFORE** writing any code or design.

## How to Use

1. Find the skill matching your current task in the trigger column
2. Load the skill by reading its `SKILL.md` file at the listed path
3. Follow ALL patterns and rules from the loaded skill
4. Multiple skills can apply simultaneously — load all that match

---

## SDD Pipeline Skills

Skills that drive the Spec-Driven Development lifecycle. Execute in order:

> `sdd-init` → `sdd-explore` → `sdd-propose` → `sdd-spec` → `sdd-design` → `sdd-tasks` → `sdd-apply` → `sdd-verify` → `sdd-archive`

| Skill | Trigger | Path |
|-------|---------|------|
| `sdd-init` | Initializing SDD in a project; "sdd init", "iniciar sdd", "openspec init" | [`.agents/skills/sdd-init/SKILL.md`](.agents/skills/sdd-init/SKILL.md) |
| `sdd-explore` | Thinking through a feature, investigating codebase, clarifying requirements | [`.agents/skills/sdd-explore/SKILL.md`](.agents/skills/sdd-explore/SKILL.md) |
| `sdd-propose` | Creating or updating a change proposal with intent, scope, and approach | [`.agents/skills/sdd-propose/SKILL.md`](.agents/skills/sdd-propose/SKILL.md) |
| `sdd-spec` | Writing or updating specifications with requirements and scenarios | [`.agents/skills/sdd-spec/SKILL.md`](.agents/skills/sdd-spec/SKILL.md) |
| `sdd-design` | Writing or updating technical design with architecture decisions | [`.agents/skills/sdd-design/SKILL.md`](.agents/skills/sdd-design/SKILL.md) |
| `sdd-tasks` | Breaking down a change into an implementation task checklist | [`.agents/skills/sdd-tasks/SKILL.md`](.agents/skills/sdd-tasks/SKILL.md) |
| `sdd-apply` | Implementing tasks — writing actual code following specs and design | [`.agents/skills/sdd-apply/SKILL.md`](.agents/skills/sdd-apply/SKILL.md) |
| `sdd-verify` | Validating that implementation matches specs, design, and tasks | [`.agents/skills/sdd-verify/SKILL.md`](.agents/skills/sdd-verify/SKILL.md) |
| `sdd-archive` | Archiving a completed change after implementation and verification | [`.agents/skills/sdd-archive/SKILL.md`](.agents/skills/sdd-archive/SKILL.md) |

---

## Design & UI Skills

| Skill | Trigger | Path |
|-------|---------|------|
| `stitch-design` | Unified entry point for Stitch design: prompt enhancement, design system synthesis, screen generation/editing | [`.agents/skills/stitch-design/SKILL.md`](.agents/skills/stitch-design/SKILL.md) |
| `stitch-loop` | Iteratively building websites using Stitch with autonomous baton-passing loop pattern | [`.agents/skills/stitch-loop/SKILL.md`](.agents/skills/stitch-loop/SKILL.md) |
| `design-md` | Analyzing Stitch projects and synthesizing a semantic design system into `DESIGN.md` files | [`.agents/skills/design-md/SKILL.md`](.agents/skills/design-md/SKILL.md) |
| `enhance-prompt` | Transforming vague UI ideas into polished, Stitch-optimized prompts | [`.agents/skills/enhance-prompt/SKILL.md`](.agents/skills/enhance-prompt/SKILL.md) |
| `gen-ui` | Generating fully functional, interactive single-file web applications (Ephemeral Apps) | [`.agents/skills/gen-ui/SKILL.md`](.agents/skills/gen-ui/SKILL.md) |
| `impeccable` | Professional-grade interfaces following the "Impeccable" framework (OKLCH, container queries) | [`.agents/skills/impeccable/SKILL.md`](.agents/skills/impeccable/SKILL.md) |
| `emil-kowalski` | UI review, animations, design engineering; /review, /polish, /spring, /stagger | [`.agents/skills/emil-kowalski/SKILL.md`](.agents/skills/emil-kowalski/SKILL.md) |

---

## Accessibility Skills

| Skill | Trigger | Path |
|-------|---------|------|
| `a11y-architect` | "generar componente", "diseñar pantalla", "accesibilidad", "inclusive design", "WCAG", "a11y" | [`.agents/skills/a11y-architect/SKILL.md`](.agents/skills/a11y-architect/SKILL.md) |
| `a11y-audit` | "auditar accesibilidad", "verificar a11y", "contraste de color", "validar accesibilidad", "ejecutar axe", "apca check" | [`.agents/skills/a11y-audit/SKILL.md`](.agents/skills/a11y-audit/SKILL.md) |

---

## Quality & Review Skills

| Skill | Trigger | Path |
|-------|---------|------|
| `judgment-day` | "judgment day", "review adversarial", "dual review", "doble review", "juzgar", "que lo juzguen" | [`.agents/skills/judgment-day/SKILL.md`](.agents/skills/judgment-day/SKILL.md) |

---

## Utility & Workflow Skills

| Skill | Trigger | Path |
|-------|---------|------|
| `skill-creator` | Creating a new skill, adding agent instructions, documenting patterns for AI | [`.agents/skills/skill-creator/SKILL.md`](.agents/skills/skill-creator/SKILL.md) |
| `skill-registry` | Creating or updating the skill registry for the project | [`.agents/skills/skill-registry/SKILL.md`](.agents/skills/skill-registry/SKILL.md) |
| `issue-creation` | Creating a GitHub issue, reporting a bug, or requesting a feature | [`.agents/skills/issue-creation/SKILL.md`](.agents/skills/issue-creation/SKILL.md) |
| `branch-pr` | Creating a pull request, opening a PR, preparing changes for review | [`.agents/skills/branch-pr/SKILL.md`](.agents/skills/branch-pr/SKILL.md) |
| `artifact-janitor` | "finalizar fase", "limpiar", "organizar archivos", "organizar artefactos", "janitor" | [`.agents/skills/artifact-janitor/SKILL.md`](.agents/skills/artifact-janitor/SKILL.md) |
| `prompt-optimizer` | "optimizar prompt", "comprimir texto", "pre-procesar para cloud", "token saver", "ahorro de tokens" | [`.agents/skills/prompt-optimizer/SKILL.md`](.agents/skills/prompt-optimizer/SKILL.md) |
| `go-testing` | Writing Go tests, using teatest, adding test coverage | [`.agents/skills/go-testing/SKILL.md`](.agents/skills/go-testing/SKILL.md) |

---

## 3D & Creative Skills

| Skill | Trigger | Path |
|-------|---------|------|
| `blender` | Creating, modifying, or managing 3D objects, scenes, or characters in Blender | [`.agents/skills/blender/SKILL.md`](.agents/skills/blender/SKILL.md) |

---

## Quick Reference

| I want to... | Use skill |
|-------------|-----------|
| Start a new feature/project from scratch | `sdd-init` → `sdd-explore` |
| Design a UI screen | `stitch-design` or `gen-ui` |
| Audit accessibility | `a11y-audit` |
| Organize generated artifacts and clean root | `artifact-janitor` |
| Review code quality | `judgment-day` |
| Optimize a prompt before sending to AI | `prompt-optimizer` |
| Create 3D assets | `blender` |
| Create a new GitHub issue | `issue-creation` |
| Open a PR | `branch-pr` |
