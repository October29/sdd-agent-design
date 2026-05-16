# Empathy Map: dom-bridge-v3-floating-ui

## 1. Contexto y Usuarios
- **Usuarios Clave**: Usuarios avanzados de Linux (CachyOS) que prefieren interfaces de texto y herramientas deterministas.
- **Escenario**: El usuario captura contenido web y espera una respuesta que sea fácil de leer, que no desaparezca prematuramente y que mantenga la estética de su flujo de trabajo basado en terminal.

## 2. Mapa de Empatía
### Dice / Hace
- "La notificación con la respuesta nunca llegó."
- "Hagámoslo de otro modo: una pequeña terminal flotante con la respuesta."
- Prefiere una herramienta que se sienta integrada pero robusta.

### Piensa / Siente
- Desconfianza en las notificaciones del sistema (pueden fallar, truncarse o ignorarse).
- Comodidad en el entorno de terminal: es su "hogar" computacional.
- Deseo de persistencia: una terminal se puede cerrar cuando el usuario decide, no cuando el sistema lo dicta.

### Pains (Dolores)
- Fragilidad de las notificaciones (not-delivery).
- Falta de control sobre la duración y el formato de la respuesta en la burbuja de notificación.
- Sensación de que la V2 falló en su promesa de "entrega garantizada".

### Gains (Ganancias)
- Respuesta renderizada con la potencia de la terminal (colores ANSI, scroll).
- Certeza visual: si la terminal se abre, la respuesta está ahí.
- Flujo de trabajo "Pop-up" que se siente más profesional y potente.

## 3. Insights Clave
- Para este usuario, "Zero-Terminal" no significa "prohibido usar terminal", sino "no me obligues a abrirla y escribir comandos yo mismo".
- Una terminal lanzada por el sistema (Pop-up) es aceptable y deseada porque actúa como un widget de UI.

## 4. HMW (How Might We)
> **¿Cómo podríamos usar un emulador de terminal ligero como "ventana de respuesta" para garantizar que la IA entregue su contenido de forma legible, persistente y sin fricción manual?**

## 5. Gate Habilitado
- [x] T1: Empatizar completado. Habilita T2: Explore (Contexto).
