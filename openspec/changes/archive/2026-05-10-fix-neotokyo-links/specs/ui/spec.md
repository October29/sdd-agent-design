# UI Delta Specification: Link Fix

## MODIFIED Requirements

### Requirement: Carga de Dependencias React
El sistema MUST cargar React 19 y ReactDOM 19 desde un CDN fiable.

#### Scenario: Carga exitosa de scripts
- GIVEN el archivo neotokyo-writer.html se abre en un navegador.
- WHEN el navegador intenta resolver las dependencias de React.
- THEN el CDN cdnjs debe servir los archivos con el tipo MIME application/javascript.
- AND React y ReactDOM deben estar disponibles globalmente para el script de la app.

## Gate Habilitado
- [x] T4: Especificación completada. Habilita T4 (Diseño Técnico).
