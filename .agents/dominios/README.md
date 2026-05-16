# Dominios de Subagentes

Esta carpeta contiene la definición de los 5 dominios especializados que respetan la regla de **máximo 3 skills por subagente**.

## Estructura de Dominios

```
dominios/
├── README.md              # Este archivo
├── dt-orchestrator/       # Coordina el flujo DT → SDD
├── design-spec/            # Explora, especifica, diseña
├── implementation/         # Descompone, codea, verifica
├── ui-ux-studio/           # Genera UI, replica Figma
└── quality-gate/           # Review, a11y, aprobación
```

## Mapa de Skills por Dominio

| Dominio | Skill 1 | Skill 2 | Skill 3 |
|---------|---------|---------|---------|
| DT Orchestrator | sdd-dt-flow | sdd-empatizar | sdd-idear |
| Design & Spec | sdd-explore | sdd-spec | sdd-design |
| Implementation | sdd-tasks | sdd-apply | sdd-verify |
| UI/UX Studio | stitch-design | figma-replicator | design-md |
| Quality Gate | judgment-day | a11y-audit | sdd-verify |

## Flujo de Handoff

```
Usuario
   ↓
DT Orchestrator (T1) → empathy-map.md
   ↓
Design & Spec (T2) → exploration.md + proposal.md
   ↓
DT Orchestrator (T3) → solution.md
   ↓
Design & Spec (T4) → design.md + spec.md
   ↓
Implementation (T5) → tasks.md + código + verify.md
   ↓
Quality Gate (gate) → quality-report.md
   ↓
DT Orchestrator (T6) → archive/ o re-iterar
```

## Reglas de Delegación

1. **Cada dominio solo actúa dentro de sus 3 skills**
2. **Si necesitas algo fuera de tus skills → delegas**
3. **Handoff siempre incluye archivos de entrada y salida**
4. **Quality Gate tiene poder de veto** (puede rechazar y forzar re-iteración)

## Extensión

Para agregar un nuevo dominio:
1. Crear carpeta: `nuevo-dominio/`
2. Crear `SYSTEM.md` siguiendo el template de los existentes
3. Actualizar este README con la nueva fila en la tabla
4. Asegurar que delegaciones estén documentadas
