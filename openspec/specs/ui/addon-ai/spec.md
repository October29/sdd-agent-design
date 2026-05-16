# Spec - Addon AI Inteligencia Viva
## Requirements
### Funcionales
1. **Contenido**: Incluir el 100% del texto extraído de https://muddy-hill-0a07.jiliar-silgado.workers.dev/ (desafíos, pilares, servicios, planes, sectores, casos, contacto).
2. **Branding**: 
   - Usar logos de /home/autumn/sdd-agent-desing/ADDONAI/ según context.md
   - Logo negro (Logo_horizontal_negro_AOIA001.png) en header/footer (fondos claros)
   - Logo blanco (Logo_horizontal_blanco_AOIA001.png) en fondos oscuros
   - Logo cuadrado (Logo_cuadrado_principal_AOIA001.png) como elemento decorativo
3. **Diseño Inteligencia Viva**:
   - Efecto Liquid Glass con refracción real (SVG displacement map)
   - Textura de ruido en todos los elementos glass
   - Alto contraste en logos (WCAG 2.2 AA)
   - Layout asimétrico no monotono
   - Fondos orgánicos (blobs) animados con refracción
   - Uso de imágenes/texturas (logos decorativos, ruido global)

### No Funcionales
- Rendimiento: Carga inicial < 2s, animaciones 60fps
- Compatibilidad: Chrome, Firefox, Safari, Edge última versión
- Responsive: Mobile-first, breakpoints md/lg
- Mantenibilidad: HTML semántico, CSS modular

## Scenarios
1. **Visualización de página**: Usuario ve logos con alto contraste, elementos glass con refracción, blobs animados, layout asimétrico, todo el contenido extraído.
2. **Interacción**: Usuario hace scroll, los elementos glass muestran efecto de refracción, los blobs se animan suavemente.
3. **Acceso móvil**: Usuario en dispositivo móvil ve layout adaptado, botones touch-friendly, texto legible.
4. **Navegación**: Usuario hace clic en enlaces del header, navega a secciones correspondientes.
