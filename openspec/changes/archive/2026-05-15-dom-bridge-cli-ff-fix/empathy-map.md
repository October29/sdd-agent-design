# Empathy Map: dom-bridge-cli-ff-fix

## 1. Contexto y Usuarios
- **Usuarios Clave**: El mismo usuario de `dom-bridge-cli` intentando instalar la herramienta en CachyOS/Firefox.
- **Escenario**: El usuario sigue las instrucciones de instalación, pero Firefox rechaza el complemento debido a una incompatibilidad en la definición del background script en el `manifest.json`.

## 2. Mapa de Empatía
### Dice / Hace
- "Ocurrió un error durante la instalación del complemento temporal."
- "background.service_worker is currently disabled. Add background.scripts."
- Reporta el error inmediatamente para buscar una solución.

### Piensa / Siente
- Frustración: "Seguí todos los pasos y no funciona en el primer paso crítico".
- Confusión: "Se supone que Manifest V3 usa service workers, ¿por qué Firefox pide background.scripts?".
- Urgencia: Quiere empezar a usar el puente de contexto ya.

### Pains (Dolores)
- El "bloqueo en la puerta": No poder siquiera cargar la extensión.
- Discrepancia entre la documentación estándar de MV3 (Chrome-centric) y la implementación actual de Firefox.

### Gains (Ganancias)
- Una solución rápida que permita cargar la extensión sin cambiar el resto de la lógica.
- Entender por qué Firefox se comporta de manera diferente.

## 3. Insights Clave
- Firefox todavía tiene diferencias sutiles en su implementación de Manifest V3 respecto a Chromium, especialmente en cómo maneja los procesos de fondo (background pages vs service workers).

## 4. HMW (How Might We)
> **¿Cómo podríamos ajustar el manifiesto de la extensión para que sea compatible con la implementación específica de Manifest V3 en Firefox sin romper la lógica del proyecto?**

## 5. Gate Habilitado
- [x] T1: Empatizar completado. Habilita T2: Explore (Contexto).
