# DOM Bridge CLI Specification

## Purpose
Establecer un puente de contexto entre el navegador Firefox y las herramientas CLI de IA, permitiendo la captura y transferencia instantánea de información web estructurada.

## Requirements

### Requirement: Captura de Contenido (EXT-01)
El sistema MUST capturar el texto visible de la pestaña activa mediante el atajo `Alt+Shift+C`.
- **Scenario**: Captura exitosa de página completa
  - GIVEN una pestaña de Firefox con contenido cargado
  - WHEN el usuario presiona `Alt+Shift+C`
  - THEN el sistema extrae el texto limpio y lo envía al servidor local.

### Requirement: Selección Inteligente (EXT-02)
El sistema SHOULD priorizar el texto seleccionado por el usuario sobre el contenido total de la página.
- **Scenario**: Captura de selección manual
  - GIVEN un párrafo seleccionado en una página web
  - WHEN el usuario presiona el atajo de captura
  - THEN el sistema envía únicamente el texto seleccionado al servidor.

### Requirement: Procesamiento de Contexto (SRV-01)
El servidor MUST recibir el payload JSON, convertirlo a Markdown e inyectar un encabezado con metadatos (URL y Timestamp).
- **Scenario**: Generación de archivo de contexto
  - GIVEN un payload JSON válido recibido en `POST /capture`
  - WHEN el servidor procesa la petición
  - THEN se sobrescribe el archivo `~/.bridge/context.md` con el formato Markdown definido.

### Requirement: Inyección en CLI (CLI-01)
El wrapper de la CLI MUST anteponer el contenido de `~/.bridge/context.md` al prompt del usuario.
- **Scenario**: Ejecución de gemini con contexto
  - GIVEN un archivo de contexto existente en `~/.bridge/context.md`
  - WHEN el usuario ejecuta `bridge-gemini "resume este texto"`
  - THEN se llama a la herramienta `gemini` con el contexto inyectado antes del prompt.

### Requirement: Feedback Visual (EXT-03)
El sistema MUST proporcionar una señal visual clara del éxito o fracaso de la captura.
- **Scenario**: Notificación de éxito
  - GIVEN una captura procesada correctamente por el servidor
  - WHEN la extensión recibe el status 200
  - THEN la pestaña activa muestra un flash verde momentáneo.

## Gate Habilitado
- [x] T3: Spec completado. Habilita T3: Design (Arquitectura/Tokens).
