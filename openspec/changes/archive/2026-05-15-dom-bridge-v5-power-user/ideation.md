# Ideation: dom-bridge-v5-power-user

## 1. Variantes Propuestas
### [A] The Universal Bridge (Seleccionada)
- **Descripción**: El servidor se convierte en una API genérica de procesamiento de texto. `bridge-clip` envía el clipboard. `bridge-ask` abre una terminal para capturar una pregunta y opcionalmente adjunta el clipboard como contexto.
- **Pros**: Coherencia total. Mínima duplicación de código.
- **Cons**: Requiere que el servidor maneje diferentes tipos de prompts (automático vs manual).

### [B] The Clipboard Watcher
- **Descripción**: El servidor vigila el portapapeles y procesa automáticamente cambios.
- **Cons**: Muy intrusivo y ruidoso (procesaría cada copia del usuario).

## 2. Decisión y Justificación
- **Seleccionada**: **Variante A**.
- **Por qué**: Respeta la intención del usuario de tener control sobre cuándo se envía información ("para poder recopilar información"), pero automatiza la interfaz de captura.

## 3. Semillas de Lógica
- **bridge-clip**: `wl-paste | curl -X POST ...`
- **bridge-ask**: `alacritty --class dom-bridge-pop -e bash -c 'QUESTION=$(gum input); curl -X POST -d "prompt=$QUESTION" ...'`
- **Servidor**: Nuevo endpoint `POST /ask` que acepta `prompt` y `context` opcional.

## 4. Gate Habilitado
- [x] T3: Idear completado. Habilita T3: Spec & Design.
