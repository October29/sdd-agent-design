# Delta for DOM Bridge V6 (Stream UI)

## ADDED Requirements

### Requirement: Respuesta en Streaming (UI-03)
El sistema MUST mostrar la respuesta de la IA en tiempo real dentro de la terminal flotante activa.
- **Scenario**: Lectura fluida
  - GIVEN la terminal flotante abierta
  - WHEN el usuario envía una consulta
  - THEN el comando `gemini` imprime la respuesta carácter a carácter en la misma ventana.

### Requirement: Autonomía de UI (CLI-06)
El script `bridge-ask` MUST gestionar el proceso de IA de forma autónoma.
- **Scenario**: Ejecución atómica
  - GIVEN el comando `bridge-ask`
  - WHEN ejecutado
  - THEN lanza Alacritty y se conecta directamente a los streams de `gemini`.

## MODIFIED Requirements

### Requirement: Entrega Visual (UI-01)
(Actualización: La terminal ya no depende de un servidor externo para el renderizado).
La respuesta de la IA es entregada directamente al `stdout` de la ventana terminal abierta por el usuario.
