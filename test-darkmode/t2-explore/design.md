# Decisiones de Arquitectura: Dark Mode

## Opciones Evaluadas

### Opción A: CSS-only con media query
- **Pros**: Simple, nativo
- **Cons**: No permite override manual, no persiste preferencia
- **Veredicto**: ❌ Rechazada

### Opción B: Context API + localStorage
- **Pros**: Control total, persistencia, React-friendly
- **Cons**: Más código inicial
- **Veredicto**: ✅ **SELECCIONADA**

### Opción C: Biblioteca externa (next-themes, etc.)
- **Pros**: Más features, probada
- **Cons**: Dependencia extra, overhead
- **Veredicto**: ❌ Rechazada (sobreingeniería para este caso)

## Arquitectura Final

```
ThemeContext
    ├── ThemeProvider (wrapper de app)
    ├── useTheme hook (consumo)
    └── localStorage (persistencia)

Toggle Component
    ├── Botón en Navbar
    ├── Icono Sol/Luna (SVG)
    └── aria-label dinámico
```

## Estrategia de Implementación
1. ThemeContext con estado 'light' | 'dark'
2. localStorage key: 'app-theme'
3. CSS variables en `:root` y `[data-theme="dark"]`
4. Toggle button en Navbar con icono condicional
5. Respetar `prefers-color-scheme` en primera visita

## Notas Técnicas
- Usar `useEffect` para hidratación (evitar FOUC)
- Classes CSS: `.theme-toggle`, `.icon-sun`, `.icon-moon`
- Color accesible: contraste 4.5:1 mínimo en ambos temas
