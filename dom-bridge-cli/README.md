# DOM Bridge CLI

Herramienta modular para capturar contenido de Firefox e inyectarlo en herramientas CLI de IA.

## Componentes

1. **Extensión Firefox**: Captura DOM/Selección con `Alt+Shift+C`.
2. **Bridge Server**: Servidor Node.js nativo (puerto 7070).
3. **CLI Wrappers**: `bridge-gemini` y `bridge-code`.

## Instalación

1. Ejecuta `./install.sh`.
2. Carga la extensión en Firefox (`about:debugging`).
3. ¡Listo!

## Uso

- Captura: `Alt+Shift+C` en cualquier pestaña.
- Consulta: `bridge-gemini "resume el contenido"`
- Ver contexto: `bridge-gemini --show-context`
- Historial: `bridge-gemini --history 5`
