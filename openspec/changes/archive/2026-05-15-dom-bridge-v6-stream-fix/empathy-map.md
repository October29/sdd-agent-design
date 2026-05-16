# Empathy Map: dom-bridge-v6-stream-fix

## 1. Contexto y Usuarios
- **Usuarios Clave**: Usuario avanzado en CachyOS que espera un comportamiento predecible del sistema.
- **Escenario**: Ejecuta el comando, escribe la pregunta, pero el pop-up se abre y no muestra la respuesta (o se cierra de inmediato).

## 2. Mapa de Empatía
### Dice / Hace
- "La IA no responde a ninguno de los dos comandos."
- "El programa capta lo que le envío, pero no veo respuesta."
- "Quiero que me responda en la misma terminal en la que escribo."

### Piensa / Siente
- Frustración operativa: La herramienta sigue siendo inconsistente.
- Impaciencia: "Solo quiero que funcione".
- Percepción de que el sistema "no está conectado" aunque los logs digan lo contrario.

### Pains (Dolores)
- UI que no entrega el resultado prometido.
- La terminal flotante se comporta como un "caja negra" que a veces no tiene salida.

## 3. Insights Clave
- El comando `bridge-popup` actual quizás está lanzando la terminal, pero el proceso de IA que escribe al archivo y la terminal que lee el archivo no están sincronizados correctamente.
- Es más eficiente conectar la salida de la IA directamente a la terminal (vía pipe) que escribir en un archivo intermedio y leerlo después.

## 4. HMW (How Might We)
> **¿Cómo podríamos conectar la salida en tiempo real de la IA directamente a la terminal flotante para que el usuario vea la respuesta escribiéndose instantáneamente en la misma ventana donde pregunta?**

## 5. Gate Habilitado
- [x] T1: Empatizar completado. Habilita T2: Explore (Contexto).
