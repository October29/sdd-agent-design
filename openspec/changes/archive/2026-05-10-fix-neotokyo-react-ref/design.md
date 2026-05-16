# Design: fix-neotokyo-react-ref

## Technical Approach
Reemplazar los enlaces de React 19 por React 18.3.1 UMD para restaurar las variables globales necesarias.

## File Changes
- `artifacts/html/neotokyo-writer.html`: Actualización de scripts.

## Correct Script Links
```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>
```
