# Ideation: dom-bridge-v4-ui-debug

## 1. Variantes Propuestas
### [A] The Dedicated Viewer (Seleccionada)
- **Descripción**: Crear `cli/bridge-popup` (bash). El servidor lo llama pasando la ruta del archivo de respuesta. El script lanza Alacritty y gestiona el ciclo de vida de la ventana.
- **Pros**: Depurable manualmente. Robusto frente a caracteres especiales.
- **Cons**: Un archivo más en el repo.

### [B] Native Node Spawn Pipe
- **Descripción**: Usar `spawn` para conectar directamente los streams de `gemini` con un proceso de terminal.
- **Cons**: Muy complejo de gestionar en Node nativo sin librerías de terminal (pty).

## 2. Decisión y Justificación
- **Seleccionada**: **Variante A**.
- **Por qué**: Sigue la filosofía modular del proyecto. Permite al usuario ejecutar `bridge-popup /tmp/test.txt` para verificar que la terminal se abre correctamente sin depender de Firefox.

## 3. Semillas de Lógica y Tokens
- **Nuevo Binario**: `bridge-popup` (en `/usr/local/bin`).
- **Prompt Refinado**: Se pasará el contenido a `gemini` mediante redirección de archivo (`gemini < file`) en lugar de argumento string.
- **Feedback**: Notificación inicial se mantiene, pero la respuesta final es EXCLUSIVA de la terminal.

## 4. Gate Habilitado
- [x] T3: Idear completado. Habilita T3: Spec & Design.
