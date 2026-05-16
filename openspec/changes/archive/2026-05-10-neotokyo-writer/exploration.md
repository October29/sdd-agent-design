## Exploration: neotokyo-writer

### Current State
El sistema cuenta con un robusto framework de ingeniería semántica (`DESIGN.md`) que ya contempla atmósferas como "Sapphire Vault" (Dark Matter + Electric Sapphire), ideal como base para el estilo Neotokyo. Existen ejemplos de aplicaciones de página única en `screens/` que utilizan Tailwind CSS y Vanilla JS/React para prototipado rápido.

### Affected Areas
- `artifacts/html/neotokyo-writer.html`: Nuevo punto de entrada para la aplicación efímera.
- `DESIGN.md`: Posible adición de un nuevo Vault ("NeoTokyo Night") con tokens específicos de neón.
- `artifacts/html/`: Destino final para las versiones generadas del prototipo.

### Approaches
1. **Single File Ephemeral App (GenUI style)** — Crear una aplicación completa en un solo archivo HTML usando Tailwind CDN, Lucide Icons y Vanilla JS para la lógica de edición.
   - Pros: Entrega inmediata, fácil de probar, sin configuración de build compleja.
   - Cons: Difícil de escalar si la lógica de hipertexto se vuelve muy compleja.
   - Effort: Low

2. **Vite + React Component** — Crear un componente React estructurado dentro del workspace principal.
   - Pros: Mejor gestión de estado para el hipertexto y el corrector, uso de librerías modernas.
   - Cons: Mayor tiempo de setup inicial para un prototipo visual.
   - Effort: Medium

### Recommendation
Se recomienda el **Enfoque 1 (Ephemeral App)** para validar rápidamente la estética y las funcionalidades clave (concentración, autoguardado). El estilo Neotokyo se beneficiará de las capacidades de Tailwind para efectos de brillo y blur. Para el hipertexto, se implementará un sistema de "Wikilinks" (`[[texto]]`) procesado en tiempo real.

### Risks
- **Rendimiento con Media**: Insertar muchos GIFs pesados podría ralentizar la carga si no se gestionan bien.
- **Corrector**: Depender del corrector nativo del navegador es seguro, pero una implementación personalizada podría entrar en conflicto con el estilo visual.
- **Complejidad del Hipertexto**: Mantener una red de enlaces coherente en una app de un solo archivo requiere una gestión de estado cuidadosa.

### Ready for Proposal
Yes — Estamos listos para proponer la arquitectura y el diseño visual basado en el Vault NeoTokyo.
