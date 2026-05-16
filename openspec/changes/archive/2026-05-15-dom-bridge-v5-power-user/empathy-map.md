# Empathy Map: dom-bridge-v5-power-user

## 1. Contexto y Usuarios
- **Usuarios Clave**: Usuarios avanzados que trabajan con múltiples fuentes (PDFs, Slack, editores de texto) y no solo con el navegador.
- **Escenario**: El usuario tiene información en el portapapeles o una duda espontánea y quiere procesarla con la IA del sistema sin abrir una terminal de trabajo pesada.

## 2. Mapa de Empatía
### Dice / Hace
- "Deberíamos poder usar el portapapeles también para enviar peticiones."
- "Un comando que genere una pequeña terminal para escribir mis consultas."
- Busca centralizar la interacción con la IA.

### Piensa / Siente
- Deseo de omnipotencia: quiere que la IA esté disponible para *cualquier* texto que vea en su pantalla.
- Eficiencia: abrir la terminal de trabajo para una pregunta rápida de 10 segundos se siente como un desperdicio.
- Valora la consistencia: si ya tiene un pop-up de respuesta, quiere un pop-up de entrada.

### Pains (Dolores)
- Limitación actual: solo funciona con Firefox.
- Inflexibilidad: el prompt está "hardcodeado" (resumen/análisis).
- Fricción: tener que copiar texto, ir a la terminal, escribir `bridge-gemini "mi pregunta"`.

### Gains (Ganancias)
- Captura universal vía portapapeles.
- Diálogo interactivo ligero mediante pop-ups de entrada.
- Una herramienta que se siente como un "Spotlight de IA" en CachyOS.

## 3. Insights Clave
- El usuario quiere que DOM Bridge sea el **punto de entrada único** para la IA en su escritorio.
- El atajo de teclado es el disparador preferido (bajo esfuerzo).

## 4. HMW (How Might We)
> **¿Cómo podríamos unificar el acceso a la IA permitiendo que cualquier fuente de texto (web, portapapeles o entrada directa) active la misma interfaz de respuesta flotante?**

## 5. Gate Habilitado
- [x] T1: Empatizar completado. Habilita T2: Explore (Contexto).
