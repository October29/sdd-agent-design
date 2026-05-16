# Editor UI Specification

## Purpose
Definir el comportamiento y requisitos funcionales de la interfaz de escritura Neotokyo.

## Requirements

### Requirement: Modo Concentración
El sistema MUST permitir al usuario ocultar todos los elementos de la interfaz excepto el área de texto.

#### Scenario: Activar modo concentración
- GIVEN que la aplicación está en modo normal con barra lateral visible.
- WHEN el usuario hace clic en el botón de "Concentración" o usa el shortcut `Cmd/Ctrl + Shift + F`.
- THEN todos los elementos decorativos y de navegación desaparecen.
- AND el área de texto se centra y expande para ocupar el espacio disponible.

### Requirement: Hipertexto (Wikilinks)
El sistema MUST identificar patrones de texto encerrados en corchetes dobles `[[ ]]` y tratarlos como enlaces internos.

#### Scenario: Crear enlace interno
- GIVEN el cursor está en el editor.
- WHEN el usuario escribe `[[Capítulo 1]]`.
- THEN el texto se visualiza con un estilo distintivo (brillo neón).
- AND al hacer clic, se dispara un evento de navegación interna (mocked para el prototipo).

### Requirement: Autoguardado
El sistema MUST persistir el contenido del editor automáticamente.

#### Scenario: Guardado automático tras cambio
- GIVEN el usuario ha escrito nuevo texto.
- WHEN pasan 5 segundos sin actividad o se cierra la pestaña.
- THEN el contenido se guarda en el `localStorage` del navegador bajo la clave `neotokyo_draft`.

### Requirement: Inserción de Media
El sistema MUST permitir la visualización de imágenes y GIFs mediante sintaxis Markdown estándar.

#### Scenario: Insertar GIF
- GIVEN el usuario pega la URL de un GIF.
- WHEN el sistema detecta el formato `![desc](url_gif)`.
- THEN el GIF se renderiza inline dentro del flujo del texto.

### Requirement: Estética y Accesibilidad
El sistema MUST cumplir con los estándares de diseño NeoTokyo y APCA.

#### Scenario: Validación de contraste
- GIVEN el tema oscuro está activo.
- WHEN se renderiza texto de cuerpo (16px).
- THEN el contraste APCA Lc MUST ser ≥ 75 respecto al fondo Deep Navy.
