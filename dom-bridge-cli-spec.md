# DOM Bridge CLI
### Especificaciones técnicas completas · v1.0 · CachyOS

---

## Resumen del proyecto

Herramienta modular que captura el contenido visible de cualquier pestaña de Firefox (DOM procesado), lo transmite a un servidor local en la máquina del usuario, y lo inyecta como contexto en herramientas CLI de inteligencia artificial como Gemini CLI u OpenCode. Permite trabajar con el contenido de una conversación web directamente desde la terminal sin copiar y pegar manualmente.

---

## Arquitectura general

```
Firefox (pestaña activa)
  → Extensión (content script)
    → localhost:7070
      → bridge-server (Node.js)
        → ~/.bridge/context.md
          → gemini / opencode CLI
```

Comunicación unidireccional Firefox → terminal. El servidor local actúa como intermediario: recibe el payload JSON de la extensión, lo limpia, lo convierte a Markdown y lo guarda en disco. El CLI wrapper lee ese archivo antes de ejecutar cualquier comando.

---

## Stack tecnológico

| Tecnología | Uso | Versión mínima |
|---|---|---|
| Node.js | Bridge Server | v20+ |
| Bash 5 | CLI Wrapper | 5.0 |
| Manifest V3 | Firefox Extension | Firefox ≥ 109 |
| systemd | Daemon de usuario | incluido en CachyOS |
| JSON | Protocolo de transporte | — |
| Markdown | Formato de contexto | — |

### Dependencias externas

- `node` ≥ 20 — runtime del servidor (disponible en CachyOS via `pacman`)
- `firefox` — cualquier versión que soporte Manifest V3 (≥ 109)
- `gemini-cli` o `opencode` — herramientas CLI de IA del usuario (ya instaladas)
- `systemd` — para correr el servidor como servicio de usuario (incluido en CachyOS)
- **Cero dependencias npm** — el servidor usa solo módulos nativos de Node.js

---

## Estructura de archivos del proyecto

```
dom-bridge-cli/
├── extension/
│   ├── manifest.json
│   ├── background.js
│   ├── content_script.js
│   ├── popup.html
│   ├── popup.js
│   └── icons/
├── server/
│   ├── bridge-server.js
│   └── dom-bridge.service
├── cli/
│   ├── bridge-gemini
│   └── bridge-code
├── install.sh
└── README.md
```

---

## Protocolo de comunicación — payload JSON

```json
POST localhost:7070/capture

{
  "url": "https://claude.ai/chat/...",
  "title": "Conversación con Claude",
  "timestamp": "2026-05-15T14:30:00Z",
  "content": "texto limpio extraído del DOM",
  "selection_only": false,
  "char_count": 4821
}
```

---

## Módulos y funciones

### Módulo A · Extensión Firefox

Extensión Manifest V3 para Firefox. Contiene un `content_script` que extrae el DOM de la pestaña activa cuando el usuario presiona un atajo de teclado. Envía el contenido limpio (sin HTML) al servidor local vía `fetch()` a `localhost:7070/capture`.

| ID | Función | Descripción |
|---|---|---|
| EXT-01 | Captura de DOM por atajo de teclado | `Alt+Shift+C` extrae el texto visible de la pestaña activa. El content script filtra elementos ocultos, scripts, y estilos. Solo captura texto limpio. |
| EXT-02 | Selección de rango personalizado | El usuario puede seleccionar texto con el mouse y capturar solo esa selección. Si no hay selección, captura toda la página. |
| EXT-03 | Envío al servidor local | POST a `localhost:7070/capture` con payload JSON que incluye `url`, `title`, `timestamp`, `content` (texto), y `selection_only` (bool). |
| EXT-04 | Popup de estado | Icono en toolbar que muestra el estado del servidor (online/offline), última captura, y botón manual de captura. |
| EXT-05 | Feedback visual de captura | Flash verde en la pestaña al capturar con éxito. Rojo si el servidor no responde, con mensaje de error en el popup. |

---

### Módulo B · Bridge Server (Node.js)

Servidor HTTP mínimo en Node.js (sin frameworks externos). Escucha en `localhost:7070`. Recibe el JSON de la extensión, procesa el texto, lo guarda en `~/.bridge/context.md` y opcionalmente notifica al usuario en terminal con una señal visual.

| ID | Función | Descripción |
|---|---|---|
| SRV-01 | Endpoint POST /capture | Recibe el payload JSON de la extensión. Valida campos obligatorios. Devuelve 200 OK o error con mensaje. |
| SRV-02 | Endpoint GET /context | Devuelve el contenido actual de `~/.bridge/context.md` en texto plano. Permite al CLI wrapper leer el contexto sin tocar el disco directamente. |
| SRV-03 | Endpoint GET /status | JSON con versión, última captura (timestamp + url + tamaño), y estado del archivo de contexto. Usado por el popup de la extensión. |
| SRV-04 | Limpieza y conversión a Markdown | Pipeline de limpieza: normaliza espacios, elimina líneas vacías excesivas, añade encabezado con URL y timestamp, convierte a Markdown estructurado. |
| SRV-05 | Historial de capturas | Guarda las últimas 10 capturas en `~/.bridge/history/` con nombre basado en timestamp. Permite recuperar capturas anteriores. |
| SRV-06 | Notificación en terminal | Al recibir una captura, imprime en stdout una línea con timestamp, URL y tamaño del contexto. Visible si el servidor corre en terminal. |
| SRV-07 | CORS solo localhost | Servidor acepta peticiones únicamente desde `localhost/127.0.0.1`. Rechaza cualquier origen externo con 403. |

---

### Módulo C · CLI Wrapper (Bash)

Script Bash que lee `~/.bridge/context.md` e inyecta su contenido como contexto al CLI de IA destino. Funciona con Gemini CLI y OpenCode. Soporta modo automático (cada comando lee el contexto) y modo manual (`--inject` explícito).

| ID | Función | Descripción |
|---|---|---|
| CLI-01 | Comando `bridge-gemini` | Wrapper de Gemini CLI. Lee el contexto de `~/.bridge/context.md` y lo antepone al prompt del usuario antes de llamar a `gemini`. |
| CLI-02 | Comando `bridge-code` | Wrapper de OpenCode. Misma lógica que CLI-01 adaptada al formato de entrada de `opencode`. |
| CLI-03 | Flag `--no-context` | Ejecuta el CLI de IA sin inyectar contexto. Útil cuando el contexto guardado no es relevante para la consulta actual. |
| CLI-04 | Flag `--show-context` | Imprime en terminal el contenido del contexto actual antes de ejecutar. Permite revisar qué se va a inyectar. |
| CLI-05 | Flag `--clear-context` | Borra el contexto actual y el historial. Confirmación requerida con prompt interactivo. |
| CLI-06 | Flag `--history [n]` | Lista las últimas n capturas del historial. Permite seleccionar una captura anterior como contexto activo. |
| CLI-07 | Indicador visual de contexto | Al ejecutar con contexto activo, imprime una línea de cabecera con la URL capturada y el tamaño. Diferencia claramente cuando hay o no contexto. |

---

### Módulo D · Instalador

Script de instalación único (`install.sh`) que configura el servidor como servicio `systemd` de usuario, instala el CLI wrapper en `/usr/local/bin`, y guía la instalación manual de la extensión en Firefox desde `about:debugging`.

---

## Fases de desarrollo

---

### Fase 1 · MVP funcional

> **Objetivo:** flujo completo end-to-end funcionando. Captura con atajo de teclado → servidor → contexto inyectado en Gemini CLI.

#### Tareas

- [ ] **EXT-01** — Implementar `content_script.js` con atajo `Alt+Shift+C` que extrae texto visible del DOM (sin HTML, sin scripts, sin estilos ocultos)
- [ ] **EXT-03** — Implementar envío POST a `localhost:7070/capture` con payload JSON (`url`, `title`, `timestamp`, `content`, `selection_only`, `char_count`)
- [ ] **SRV-01** — Crear `bridge-server.js` con endpoint `POST /capture` que valida el payload y responde 200 OK o error
- [ ] **SRV-04** — Implementar pipeline de limpieza de texto y conversión a Markdown con encabezado (URL + timestamp), guardar en `~/.bridge/context.md`
- [ ] **CLI-01** — Crear script `bridge-gemini` que lee `~/.bridge/context.md` y lo antepone al prompt antes de llamar a `gemini`
- [ ] Crear `manifest.json` mínimo (Manifest V3) con permisos `activeTab`, `scripting`, `host_permissions` para localhost
- [ ] Probar flujo completo: captura en claude.ai → archivo generado → `bridge-gemini "resume lo anterior"`

**Entregable:** el flujo funciona de punta a punta en CachyOS.

---

### Fase 2 · Estabilidad y UX

> **Objetivo:** herramienta instalable, estable y con feedback visual claro para el usuario.

#### Tareas

- [ ] **EXT-04** — Crear `popup.html` y `popup.js` con estado del servidor (online/offline), datos de última captura, y botón manual de captura
- [ ] **EXT-05** — Implementar feedback visual en la pestaña (flash verde/rojo) según resultado del envío
- [ ] **SRV-02** — Agregar endpoint `GET /context` que devuelve `~/.bridge/context.md` en texto plano
- [ ] **SRV-03** — Agregar endpoint `GET /status` con JSON de versión, última captura y estado del archivo
- [ ] **SRV-06** — Imprimir en stdout una línea de notificación por cada captura recibida (timestamp + url + tamaño)
- [ ] **SRV-07** — Implementar restricción CORS: solo aceptar peticiones desde `localhost` / `127.0.0.1`, rechazar externos con 403
- [ ] **CLI-03** — Agregar flag `--no-context` al wrapper
- [ ] **CLI-04** — Agregar flag `--show-context` que imprime el contexto antes de ejecutar
- [ ] **CLI-05** — Agregar flag `--clear-context` con confirmación interactiva
- [ ] **Módulo D** — Escribir `install.sh` que configura `systemd` de usuario, instala el CLI en `/usr/local/bin`, y guía la instalación de la extensión
- [ ] Escribir `dom-bridge.service` para systemd de usuario con `Restart=on-failure`
- [ ] Probar instalación limpia en CachyOS desde cero

**Entregable:** herramienta instalable y estable, lista para uso diario.

---

### Fase 3 · Funciones avanzadas

> **Objetivo:** herramienta completa con historial, selección de texto y soporte para OpenCode.

#### Tareas

- [ ] **EXT-02** — Implementar captura de selección de texto con mouse. Si hay texto seleccionado, capturar solo esa parte; si no, capturar página completa
- [ ] **SRV-05** — Implementar historial de capturas: guardar cada captura en `~/.bridge/history/<timestamp>.md`, mantener máximo 10 archivos (rotar automáticamente)
- [ ] **CLI-02** — Crear script `bridge-code` wrapper para OpenCode con la misma lógica de inyección de contexto
- [ ] **CLI-06** — Agregar flag `--history [n]` que lista las últimas n capturas y permite seleccionar una como contexto activo
- [ ] **CLI-07** — Agregar indicador visual en cabecera de cada ejecución mostrando URL capturada y tamaño del contexto
- [ ] Agregar iconos a la extensión (16px, 48px, 128px) para la toolbar de Firefox
- [ ] Escribir `README.md` completo con instalación, uso, y referencia de comandos
- [ ] Revisar y cerrar todos los casos de error no manejados en los tres módulos

**Entregable:** herramienta completa con todas las funciones especificadas.

---

## Criterios de terminación del proyecto

- [ ] El atajo `Alt+Shift+C` en Firefox captura y envía el contenido de claude.ai al servidor sin errores
- [ ] El servidor corre como servicio systemd de usuario y se inicia automáticamente con la sesión
- [ ] `bridge-gemini "tu pregunta"` inyecta el contexto capturado y responde con la IA
- [ ] El historial guarda las últimas 10 capturas y permite seleccionar una como contexto activo
- [ ] El instalador completa el setup en menos de 5 minutos en CachyOS limpio
- [ ] Zero dependencias npm — el servidor funciona solo con Node.js del sistema

---

*DOM Bridge CLI · CachyOS · v1.0*
