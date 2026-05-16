# Empathy Map: disenar-landing-page-con-texturas-de-cristal-refra

## 1. Contexto y Usuarios
- **Usuarios Clave**: 
  - **Entusiasta de la Estética (Curador Visual)**: Valora el pulido extremo y la fidelidad visual sobre la funcionalidad pura.
  - **Desarrollador/Diseñador Tech-Forward**: Busca inspiración en técnicas avanzadas de renderizado en web (Three.js, Shaders).
- **Escenario**: El usuario está cansado de interfaces planas o con simples "blur" (glassmorphism estándar). Busca una experiencia que se sienta "física", donde la luz y el cristal interactúen de forma realista y reactiva al movimiento.

## 2. Mapa de Empatía
### Dice / Hace
- Pide explícitamente "texturas que simulen el cristal y la refracción de la luz".
- Rechaza los "simples difuminados" (anti-simple-blur).
- Requiere interactividad: "que reaccionen al movimiento del mouse".
- Enfatiza el balance "minimalista pero moderno".

### Piensa / Siente
- Siente que la web actual es visualmente monótona.
- Cree que la interactividad física (fricción, refracción, luz) aumenta el valor percibido del producto.
- Le preocupa que la implementación sea "barata" o se sienta como un filtro estático.
- Desea una interfaz que se sienta "viva" y orgánica.

### Pains (Dolores)
- El "Glassmorphism" genérico que solo usa `backdrop-filter: blur`.
- Interfaces estáticas que no responden al usuario de forma elegante.
- Complejidad técnica para lograr refracción real sin sacrificar rendimiento.

### Gains (Ganancias)
- Una interfaz que destaque por su sofisticación técnica y visual.
- Sensación de "premiumness" a través de la física de la luz.
- Experiencia inmersiva y táctil (visual-touch).

## 3. Insights Clave
- El usuario asocia la **refracción real** con alta calidad y modernidad, diferenciándola de los efectos CSS estándar.
- La **reactividad al mouse** no es solo decorativa; es el puente que hace que el cristal se sienta real (física de la luz incidente).
- El minimalismo debe servir como lienzo para que los efectos de luz sean los protagonistas, no como una excusa para la simplicidad.

## 4. HMW (How Might We)
> **¿Cómo podríamos diseñar una experiencia web donde el cristal y la luz se comporten físicamente para que el usuario sienta una conexión táctil y sofisticada con la interfaz, superando la bidimensionalidad del diseño plano convencional?**

## 5. Gate Habilitado
- [x] T1: Empatizar completado. Habilita T2: Explore (Contexto).
