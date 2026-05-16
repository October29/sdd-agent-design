# Empathy Map: fix-neotokyo-react-ref

## 1. Contexto y Usuarios
- **Usuarios Clave**: El usuario que intenta ejecutar su "Transmission" en el NeoTokyo Writer.
- **Escenario**: La pantalla sigue fallando, ahora con un error de referencia en la consola que impide la renderización de React, a pesar de que los archivos parecen cargar (no hay errores 404).

## 2. Mapa de Empatía
### Dice / Hace
- "React is not defined".
- Copia el stack trace de Babel.
- Frustración por fallos encadenados.

### Piensa / Siente
- "La solución anterior no fue suficiente".
- Incertidumbre sobre si la arquitectura de "archivo único" es viable.
- Deseo de ver la interfaz de una vez por todas.

### Pains (Dolores)
- El "miedo al vacío" (pantalla en blanco/negro) persiste.
- Los tecnicismos de los CDNs estorban la creatividad.

### Gains (Ganancias)
- Un entorno de escritura que "simplemente funcione".

## 3. Insights Clave
- **Incompatibilidad UMD/ESM**: React 19 ha cambiado su distribución. Es posible que los archivos cargados no expongan `React` globalmente de la forma en que Babel Standalone lo espera si no se usa la versión exacta de "UMD".

## 4. HMW (How Might We)
> **¿Cómo podríamos garantizar que React 19 esté disponible globalmente para el transformador de Babel en un entorno local (file://), eliminando cualquier error de referencia?**

## 5. Gate Habilitado
- [x] T1: Empatizar completado. Habilita T2: Explore (Contexto).
