# Exploración: Dark Mode Toggle

## Hallazgos del Codebase

### Estructura Existente
- **Navbar**: `src/components/Navbar.tsx`
- **Estilos**: CSS Modules (`Navbar.module.css`)
- **Stack**: React 18 + TypeScript
- **Estado Global**: Ninguno actualmente

### Dependencias Relevantes
- ✅ React Context API disponible
- ✅ localStorage API disponible
- ❌ Sin sistema de theming existente
- ❌ Sin CSS variables definidas

### Patrones Encontrados
- Componentes funcionales con hooks
- Estilos modulares por componente
- Iconos como componentes SVG inline

## Riesgos Identificados
1. **Cascada de estilos**: Cambiar tema afectará múltiples componentes
2. **Flash de tema claro**: Posible FOUC (Flash of Unstyled Content) al cargar
3. **Persistencia**: Necesitamos manejar estado entre sesiones

## Recomendación Pre-diseño
Implementar Theme Provider con Context API + localStorage + CSS variables para evitar prop drilling.
