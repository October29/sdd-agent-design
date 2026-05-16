# Delta for DOM Bridge V4 (Reliability Fix)

## ADDED Requirements

### Requirement: Script de Visualización (CLI-03)
El sistema MUST contar con un script `bridge-popup` para gestionar la apertura de la terminal flotante.
- **Scenario**: Ejecución manual de prueba
  - GIVEN un archivo de texto en `/tmp/test.txt`
  - WHEN el usuario ejecuta `bridge-popup /tmp/test.txt`
  - THEN se abre una terminal Alacritty flotante mostrando el contenido.

### Requirement: Inyección de IA por Redirección (SRV-11)
El servidor MUST inyectar el contenido a `gemini` utilizando redirección de archivo o stdin para evitar límites de argumentos.
- **Scenario**: Captura de página muy extensa
  - GIVEN una captura de >50KB
  - WHEN el servidor dispara el proceso IA
  - THEN la IA recibe el contenido íntegro sin errores de shell.

## MODIFIED Requirements

### Requirement: Entrega Visual (UI-01)
(Actualización: Se delega al script `bridge-popup`).
El servidor MUST invocar a `bridge-popup` con la ruta de la respuesta una vez finalizado el proceso de la IA.
