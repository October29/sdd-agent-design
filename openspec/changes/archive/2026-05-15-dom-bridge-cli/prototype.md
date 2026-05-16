# Prototype: dom-bridge-cli

## 1. User Flows (Caminos Críticos)

### Flujo: Captura Instantánea de Contexto
1. **Entrada**: El usuario está en una página de documentación técnica en Firefox.
2. **Acción**: Presiona `Alt+Shift+C`.
3. **Respuesta**: La página hace un breve destello (flash) verde. En la terminal donde corre el servidor, aparece una línea indicando la recepción de la captura.
4. **Cierre**: El usuario escribe `bridge-gemini "resume"` en su terminal y obtiene la respuesta de la IA basada en el contenido recién capturado.

### Flujo: Captura de Selección Específica
1. **Entrada**: El usuario lee un hilo largo en un foro pero solo le interesa un bloque de código.
2. **Acción**: Selecciona el bloque de código con el mouse y presiona `Alt+Shift+C`.
3. **Respuesta**: Flash verde en la pestaña.
4. **Cierre**: El usuario usa `bridge-gemini --show-context` para verificar que solo se capturó el código y luego procede con su consulta.

### Flujo: Recuperación de Historial
1. **Entrada**: El usuario capturó algo hace 10 minutos y quiere volver a usarlo.
2. **Acción**: Ejecuta `bridge-gemini --history 5`.
3. **Respuesta**: La CLI muestra una lista numerada de las últimas 5 capturas con su URL y timestamp.
4. **Cierre**: El usuario selecciona el número correspondiente y el contexto se activa para el siguiente comando.

## 2. Composición de Módulos

- **Módulo A: Extensión (Firefox)**
  - `ContentScript`: Escucha eventos de teclado, detecta `window.getSelection()`, extrae `document.body.innerText` (filtrado) y realiza el `fetch`.
  - `PopupUI`: Muestra el estado de conexión con el servidor (vía `GET /status`).
- **Módulo B: Bridge Server (Node.js)**
  - `HttpListener`: Gestiona las rutas `/capture`, `/status`, `/context`.
  - `MarkdownTransformer`: Limpia el texto crudo y genera el archivo `.md`.
  - `HistoryManager`: Gestiona la rotación de archivos en `~/.bridge/history/`.
- **Módulo C: CLI Wrapper (Bash)**
  - `ContextInjector`: Lee el archivo y lo pasa como argumento a `gemini`.
  - `HistoryExplorer`: Interactúa con el servidor para listar y seleccionar capturas pasadas.

## 3. Estructura de Interfaz (Wireframe)

### Popup de la Extensión
```text
+----------------------------+
| [@] DOM Bridge CLI    [X]  |
+----------------------------+
| Status: [● Online]         |
| Port: 7070                 |
+----------------------------+
| Last Capture:              |
| > 14:30 - github.com/...   |
+----------------------------+
| [[ CAPTURE PAGE ]]         |
+----------------------------+
```

### Output de la Terminal (Servidor)
```text
[BRIDGE] Server listening on localhost:7070
[BRIDGE] 14:30:22 | CAPTURE | https://developer.mozilla.org/ | 4.2 KB
[BRIDGE] 14:32:10 | CAPTURE (Selection) | https://github.com/ | 1.1 KB
```

## 4. Checklist de Interacciones Clave
- [x] Validar feedback visual (flash CSS) en captura.
- [x] Manejar estado de error (servidor caído) mostrando icono rojo en extensión.
- [x] Confirmación interactiva al ejecutar `--clear-context`.

## 5. Gate Habilitado
- [x] T4: Prototipar completado. Habilita T4: Tasks (Composición/Módulos).
