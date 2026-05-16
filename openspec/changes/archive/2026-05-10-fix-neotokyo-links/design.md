# Design: fix-neotokyo-links

## Technical Approach
Reemplazar los scripts de unpkg por enlaces directos a la versión UMD de React 19 hospedada en cdnjs.

## File Changes

| File | Action | Description |
|------|--------|-------------|
| `artifacts/html/neotokyo-writer.html` | Modify | Actualización de `<script src="...">`. |

## Proposed Script Tags
```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/react/19.0.0/umd/react.production.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/19.0.0/umd/react-dom.production.min.js"></script>
```
Nota: También se utilizará el transformador Babel más estable si es necesario, pero el problema reportado es MIME en React/ReactDOM.
