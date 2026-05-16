# Delta for Extension (Firefox Fix)

## MODIFIED Requirements

### Requirement: Definición de Background (EXT-04)
El sistema MUST definir el script de fondo utilizando la sintaxis compatible con Firefox MV3.
(Anteriormente: Se usaba `service_worker`).

#### Scenario: Carga exitosa en Firefox
- GIVEN un archivo `manifest.json` con `background.scripts` definido como un array.
- WHEN el usuario carga la extensión en `about:debugging`.
- THEN Firefox acepta el manifiesto y activa el background script.
