# UI Specification: React Availability

## ADDED Requirements

### Requirement: Retrocompatibilidad de Dependencias
El sistema MUST utilizar versiones de librerías que expongan variables globales si se utiliza el transformador Babel Standalone.

#### Scenario: Inicialización exitosa de React
- GIVEN los scripts de React 18.3.1 UMD están en el head.
- WHEN el navegador termina de cargar los scripts.
- THEN `window.React` y `window.ReactDOM` deben estar definidos.
- AND el script de la app debe poder desestructurar hooks (`useState`, `useEffect`).

## Gate Habilitado
- [x] T4: Especificación completada. Habilita T4 (Diseño Técnico).
