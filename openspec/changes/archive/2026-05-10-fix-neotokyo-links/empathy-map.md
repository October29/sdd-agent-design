# Empathy Map: fix-neotokyo-links

## 1. Contexto y Usuarios
- **Usuarios Clave**: Escritores frustrados por el fallo técnico inicial.
- **Escenario**: Pantalla negra al abrir la app debido a bloqueos de seguridad del navegador sobre las dependencias.

## 2. Mapa de Empatía
### Dice / Hace
- "Bloqueado debido a MIME type mismatch".
- Reporta que React no carga.
- Muestra la consola del navegador con errores 404 o 403 disfrazados de MIME errors.

### Piensa / Siente
- "Parece que la app no está terminada".
- Frustración por no poder probar la estética NeoTokyo.

### Pains (Dolores)
- Aplicación inservible de entrada.

### Gains (Ganancias)
- Carga instantánea y robusta.

## 3. Insights Clave
- **Unpkg es inestable para rutas UMD genéricas en React 19**: Es preferible usar versiones específicas y CDNs más deterministas como Cloudflare (cdnjs) o esm.sh.

## 4. HMW (How Might We)
> **¿Cómo podríamos asegurar una carga 100% fiable de las dependencias para que el usuario nunca vea una pantalla en negro?**

## 5. Gate Habilitado
- [x] T1: Empatizar completado. Habilita T2: Explore (Contexto).
