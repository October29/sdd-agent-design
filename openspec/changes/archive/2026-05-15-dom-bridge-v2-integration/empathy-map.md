# Empathy Map: dom-bridge-v2-integration

## 1. Contexto y Usuarios
- **Usuarios Clave**: Usuarios avanzados de IA que buscan máxima eficiencia.
- **Escenario**: El usuario está en el navegador y quiere la respuesta de la IA *ahora*, sin cambiar de ventana, sin abrir terminales y sin gestionar procesos.

## 2. Mapa de Empatía
### Dice / Hace
- "Genera más incomodidades que el copiar y pegar."
- "Tener que arrancar la app desde la terminal resulta tedioso."
- Propone: Servicio siempre activo + Cuadro de respuesta tipo notificación.

### Piensa / Siente
- Frustración por la "fricción operativa": la herramienta debería ahorrar tiempo, no añadir pasos de gestión.
- Deseo de una experiencia "Apple-like": fluida, invisible y siempre disponible.
- Valora la utilidad del puente, pero rechaza la interfaz (o falta de ella) actual.

### Pains (Dolores)
- Carga cognitiva de recordar iniciar el servidor.
- Context Switching: Saltos forzados entre Firefox y la Terminal.
- Latencia operativa: El tiempo entre "necesito saber esto" y ver la respuesta es demasiado alto.

### Gains (Ganancias)
- Respuesta inmediata en un overlay/notificación.
- Automatización total del servicio (Systemd autostart).
- Sensación de "IA integrada en el sistema operativo".

## 3. Insights Clave
- El usuario no quiere un "CLI Wrapper", quiere un **Asistente de Sistema** que use la CLI por debajo de forma invisible.
- La terminal es vista como un obstáculo para el flujo de pensamiento, no como una herramienta de trabajo en este caso.

## 4. HMW (How Might We)
> **¿Cómo podríamos transformar el puente de datos en un servicio invisible que proporcione respuestas de IA instantáneas y visuales sin que el usuario tenga que interactuar nunca con la terminal?**

## 5. Gate Habilitado
- [x] T1: Empatizar completado. Habilita T2: Explore (Contexto).
