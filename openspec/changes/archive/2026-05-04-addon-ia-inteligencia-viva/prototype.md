# Prototype: addon-ia-inteligencia-viva

## 1. User Flows (Caminos Críticos)

### Flujo: Descubrimiento de Valor (Landing Journey)
1. **Entrada**: El usuario aterriza en la web y es recibido por la "Atmósfera de Inteligencia Viva" (blobs orgánicos y refracción).
2. **Acción**: Scroll vertical asimétrico.
3. **Respuesta**: Las secciones de "Desafíos" y "Solución" aparecen con un efecto de desenfoque progresivo (glass-in) mientras el contenido textual se desliza sutilmente.
4. **Cierre**: El usuario llega a la sección de "Planes" y el botón "Solicitar Diagnóstico" resalta con un aura cian, invitando a la conversión.

### Flujo: Validación de Credibilidad
1. **Entrada**: Usuario busca pruebas de competencia técnica.
2. **Acción**: Hover sobre los "Pilares de Especialización" o "Casos de Éxito".
3. **Respuesta**: La tarjeta de cristal reacciona con un destello de luz interno y revela detalles adicionales o métricas de impacto (ROI).
4. **Cierre**: Usuario percibe la robustez empresarial tras la estética líquida.

## 2. Composición de Módulos (Single Page Architecture)

- **Global Context (SVG Filters)**: Define la lógica de refracción `liquid-glass-refraction` disponible para todos los elementos.
- **Section: Hero**: 
    - `IridescentTitle`: Título animado con gradiente.
    - `DecorativeLogo`: Logo cuadrado con refracción en capas profundas.
- **Section: Problem/Solution**: 
    - `AsymmetricGrid`: Contenedor para texto e imágenes/gráficos con alineación alterna.
    - `GlassCard`: Componente reutilizable para desafíos y pilares.
- **Section: Conversion (CTA)**: 
    - `GlassFormContainer`: Formulario o bloque de contacto integrado en una gran capa de cristal.
- **Global Background**: 
    - `AnimatedBlobs`: 3-4 esferas orgánicas con movimiento errático suave.

## 3. Estructura de Interfaz (Wireframe)
```text
+-----------------------------------------------------------+
| [ Logo Addon (Black) ]                [ Nav: Desafíos... ] |
+-----------------------------------------------------------+
|                                                           |
|    IRIDISCENT HERO TITLE                                  |
|    "EL PUENTE HACIA LA EFICIENCIA..."                     |
|                                                           |
|    [ CTA: Diagnóstico ]      [ Glass: Servicios ]         |
|                                                           |
|             ( ( ( Animated Organic Blob ) ) )             |
+-----------------------------------------------------------+
| [ Image (Glass) ]   |  DESAFÍOS DEL MERCADO               |
|                     |  - Sistemas Legados                 |
|                     |  - Datos Aislados                   |
+-----------------------------------------------------------+
| NUESTRA SOLUCIÓN    |  [ Glass Illustration ]             |
| "Arquitectura + IA" |                                     |
+-----------------------------------------------------------+
| [ Footer: Contacto & Social ]                             |
+-----------------------------------------------------------+
```

## 4. Checklist de Interacciones Clave
- [x] Los logos de la carpeta `ADDONAI/` deben cargar correctamente y con el contraste adecuado.
- [x] El filtro SVG no debe pixelar el texto en el escalado.
- [x] El scroll debe sentirse fluido a pesar de los `backdrop-filters`.

## 5. Gate Habilitado
- [x] T4: Prototipar completado. Habilita T4: Tasks (Composición/Módulos).
