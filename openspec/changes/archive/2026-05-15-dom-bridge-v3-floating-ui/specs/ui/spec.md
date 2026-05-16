# Delta for DOM Bridge V3 UI

## ADDED Requirements

### Requirement: Ventana de Respuesta Flotante (UI-01)
El sistema MUST mostrar la respuesta de la IA en una ventana de terminal flotante dedicada.
- **Scenario**: Visualización de respuesta en pop-up
  - GIVEN una respuesta generada por la IA
  - WHEN el servidor recibe la respuesta
  - THEN se lanza una instancia de Alacritty con la clase `dom-bridge-pop` mostrando el texto.

### Requirement: Persistencia de Respuesta (UI-02)
La ventana de respuesta MUST permanecer abierta hasta que el usuario decida cerrarla explícitamente.
- **Scenario**: Lectura prolongada
  - GIVEN la ventana de respuesta abierta
  - WHEN el usuario termina de leer
  - THEN presiona una tecla para cerrar la ventana.

## MODIFIED Requirements

### Requirement: Notificación de Estado (SRV-09)
(Anteriormente: Se usaba para mostrar la respuesta completa).
El sistema SHOULD usar notificaciones solo para indicar el inicio del proceso ("Procesando..."), no para la respuesta final.

### Requirement: Configuración de Entorno (INST-02)
El script de instalación MUST configurar las reglas de ventana del gestor de escritorio (Hyprland) para asegurar el comportamiento flotante.
