# Delta for DOM Bridge V5 (Power User Features)

## ADDED Requirements

### Requirement: Captura de Portapapeles (CLI-04)
El sistema MUST permitir el envío del contenido del portapapeles a la IA mediante el comando `bridge-clip`.
- **Scenario**: Análisis de clipboard
  - GIVEN un texto copiado en el sistema (Wayland)
  - WHEN el usuario ejecuta `bridge-clip`
  - THEN el sistema lee el contenido vía `wl-paste` y dispara una petición de IA automática.

### Requirement: Interfaz de Consulta Directa (CLI-05)
El sistema MUST proporcionar una interfaz de entrada rápida mediante el comando `bridge-ask`.
- **Scenario**: Consulta personalizada con contexto de clipboard
  - GIVEN el comando `bridge-ask` es ejecutado
  - WHEN se abre la terminal flotante con `gum input`
  - THEN el usuario escribe su duda y el sistema la procesa usando el clipboard como contexto adicional.

### Requirement: Endpoint de Consultas Libres (SRV-12)
El servidor MUST exponer un endpoint `/ask` para manejar prompts definidos por el usuario.
- **Scenario**: Recepción de consulta manual
  - GIVEN un payload JSON con `prompt` y `context`
  - WHEN el servidor recibe la petición en `POST /ask`
  - THEN se concatena el prompt con el contexto y se dispara el pipeline de IA y visualización.

## Gate Habilitado
- [x] T3: Spec completado. Habilita T3: Design.
