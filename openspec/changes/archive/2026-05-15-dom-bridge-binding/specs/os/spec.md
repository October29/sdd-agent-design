# Delta for OS Integration (Hyprland Bindings)

## ADDED Requirements

### Requirement: Atajo de Consulta Global (OS-01)
El sistema MUST abrir la interfaz de consulta `bridge-ask` al presionar `SUPER + SHIFT + A`.
- **Scenario**: Invocación rápida
  - GIVEN el usuario en cualquier aplicación
  - WHEN presiona `SUPER + SHIFT + A`
  - THEN se abre el pop-up de entrada de la IA.

### Requirement: Atajo de Portapapeles Global (OS-02)
El sistema MUST procesar el portapapeles mediante `bridge-clip` al presionar `SUPER + SHIFT + K`.
- **Scenario**: Análisis de clipboard rápido
  - GIVEN texto copiado en el portapapeles
  - WHEN presiona `SUPER + SHIFT + K`
  - THEN se dispara el resumen de la IA y se muestra en la terminal flotante.

## MODIFIED Requirements

### Requirement: Gestión de Conflictos (OS-03)
El sistema MUST liberar el atajo `SUPER + SHIFT + A` de su función previa (ChatGPT) antes de asignar la nueva tarea.
