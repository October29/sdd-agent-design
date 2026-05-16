# Empathy Map: dom-bridge-cli

## 1. Contexto y Usuarios
- **Usuarios Clave**: Desarrolladores, investigadores y usuarios intensivos de IA en terminal (CachyOS/Linux) que utilizan modelos como Gemini o Claude para analizar información web.
- **Escenario**: El usuario está navegando por una documentación técnica, un hilo de foro o un chat de IA (Claude/ChatGPT) en Firefox y necesita pasar esa información rápidamente a su terminal para procesarla con sus herramientas CLI de IA sin el tedio de seleccionar, copiar, cambiar de ventana y pegar.

## 2. Mapa de Empatía
### Dice / Hace
- "Me cansa estar copiando y pegando fragmentos de la web a la terminal todo el tiempo."
- Utiliza atajos de teclado para ganar velocidad.
- Prefiere herramientas modulares que se integren con su flujo de trabajo actual (Bash, CLI).
- Solicita una solución que "simplemente funcione" sin dependencias pesadas (zero npm deps).

### Piensa / Siente
- "La IA en la terminal es potente, pero el cuello de botella es la entrada de datos."
- Siente frustración cuando pierde el hilo de la conversación al cambiar de contexto.
- Valora la privacidad y la simplicidad (uso de módulos nativos de Node.js).
- Desea una integración "invisible" entre el navegador y la CLI.

### Pains (Dolores)
- Fricción de copiar/pegar manual (context switching).
- Formateo inconsistente al copiar desde la web (perder estructura Markdown).
- Complejidad de configuración de herramientas que requieren muchos paquetes npm.
- Falta de historial persistente de lo que se ha inyectado a la IA.

### Gains (Ganancias)
- Fluidez total entre navegación y ejecución de comandos de IA.
- Contexto enriquecido automáticamente con URL y metadatos.
- Control total sobre qué se envía (selección vs página completa).
- Sistema ligero y robusto integrado en el sistema operativo (systemd).

## 3. Insights Clave
- El usuario no busca solo una herramienta de captura, sino un **puente de contexto** que mantenga la coherencia entre lo que ve y lo que pregunta a la IA.
- La simplicidad arquitectónica (Bash + Node nativo) es una ventaja competitiva de UX para este perfil de usuario.

## 4. HMW (How Might We)
> **¿Cómo podríamos eliminar la barrera física del "copiar y pegar" para que los usuarios de CLI puedan inyectar contexto web de forma instantánea y estructurada en sus flujos de IA?**

## 5. Gate Habilitado
- [x] T1: Empatizar completado. Habilita T2: Explore (Contexto).
