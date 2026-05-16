# Ideation: dom-bridge-v2-integration

## 1. Variantes Propuestas
### [A] The Silent Butler (Seleccionada)
- **Descripción**: El servidor se convierte en un agente proactivo. Al recibir una captura, ejecuta inmediatamente un prompt predefinido (ej: "Resume este contenido") usando `gemini-cli` y envía el resultado a una notificación del sistema.
- **Pros**: Zero-friction. El usuario solo presiona un atajo y recibe una respuesta.
- **Cons**: Menos flexibilidad para prompts personalizados por captura (inicialmente).

### [B] The Interactive Bubble
- **Descripción**: Al capturar, se muestra una notificación con botones (ej: "Resumir", "Extraer Código", "Analizar"). El servidor espera la acción antes de ejecutar la IA.
- **Pros**: Más control.
- **Cons**: Requiere soporte de acciones en el servidor de notificaciones (no siempre disponible o consistente entre distros).

## 2. Decisión y Justificación
- **Seleccionada**: **Variante A (The Silent Butler)**.
- **Por qué**: Maximiza la ganancia identificada en T1 (eliminar tedio y terminal). Es la implementación más "invisible" y directa.

## 3. Semillas de Lógica
- **Automatización**: Servicio Systemd con `WantedBy=default.target` para inicio en login.
- **Pipeline**: `Capture -> Node Server -> spawn('gemini') -> notify-send`.
- **Feedback**: Notificación inicial "Capturando..." -> Notificación final con el texto de la respuesta.

## 4. Gate Habilitado
- [x] T3: Idear completado. Habilita T3: Spec & Design.
