# Empathy Map: dom-bridge-v4-ui-debug

## 1. Contexto y Usuarios
- **Usuarios Clave**: El usuario de CachyOS que busca una respuesta visual confiable.
- **Escenario**: Tras capturar contenido, la terminal flotante prometida no aparece, y el usuario sigue recibiendo notificaciones truncadas o inconsistentes.

## 2. Mapa de Empatía
### Dice / Hace
- "No parece que se genere una terminal persistente."
- "Parecen notificaciones que no logran mostrar toda la información."
- "Por favor revisa a fondo el proyecto y corrígelo."

### Piensa / Siente
- Frustración acumulada: "Ya vamos por la tercera versión y la parte visual sigue fallando".
- Confusión: "Me dijeron que saldría una terminal, pero veo notificaciones".
- Escepticismo sobre la robustez de la solución actual.

### Pains (Dolores)
- Falta de feedback visual correcto.
- Información perdida (truncada).
- Inconsistencia entre lo prometido y lo ejecutado.

### Gains (Ganancias)
- Una interfaz que REALMENTE se abra y no se cierre hasta ser leída.
- Certeza técnica de que el puente funciona de punta a punta.

## 3. Insights Clave
- Es probable que el servicio `systemd` (que corre como usuario) no tenga acceso al `DISPLAY` o `WAYLAND_DISPLAY` necesario para lanzar Alacritty, o que el proceso muera silenciosamente.
- El usuario asocia la falla con "notificaciones que no muestran todo", lo que implica que el servidor quizás está fallando en el `exec` de Alacritty y cayendo en un fallback o simplemente enviando logs a algún lugar que el usuario percibe como notificaciones fallidas.

## 4. HMW (How Might We)
> **¿Cómo podríamos garantizar que el servidor de fondo pueda lanzar una ventana de terminal en la sesión gráfica activa con éxito el 100% de las veces?**

## 5. Gate Habilitado
- [x] T1: Empatizar completado. Habilita T2: Explore (Contexto).
