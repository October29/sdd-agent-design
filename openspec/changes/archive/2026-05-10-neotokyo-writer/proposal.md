# Proposal: neotokyo-writer

## Intent
Crear una herramienta de escritura inmersiva que elimine la fricción creativa mediante una atmósfera "Neotokyo" (Cyberpunk) y herramientas de organización no lineal (hipertexto).

## Scope

### In Scope
- Estética Neotokyo: Interfaz oscura con acentos neón y efectos de cristal.
- Modo Concentración: Interfaz minimalista que oculta distracciones.
- Hipertexto: Soporte para enlaces internos estilo Wikilinks (`[[link]]`).
- Media: Inserción de imágenes y GIFs vía URL o Drag & Drop.
- Utilidades: Autoguardado en `localStorage` y corrector ortográfico nativo.

### Out of Scope
- Sincronización en la nube (backend).
- Colaboración en tiempo real.
- Exportación avanzada (PDF/LaTeX).

## Approach
Desarrollo de una **Ephemeral App** basada en React 19 y Tailwind CSS en un solo archivo HTML. Se utilizará `localStorage` para persistencia y una arquitectura de componentes atómicos para la interfaz.

## Affected Areas

| Area | Impact | Description |
|------|--------|-------------|
| `artifacts/html/neotokyo-writer.html` | New | Aplicación principal. |
| `DESIGN.md` | Modified | Inclusión de tokens de atmósfera NeoTokyo. |

## Risks

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| Límite de Storage | Med | Advertir al usuario si el contenido excede 5MB. |
| Estética vs Usabilidad | Low | Validar contrastes APCA Lc ≥ 75 para texto crítico. |

## Rollback Plan
Eliminar el archivo `neotokyo-writer.html` y revertir cambios en `DESIGN.md`.

## Dependencies
- Tailwind CSS CDN, Lucide Icons, React/ReactDOM CDN.

## Success Criteria
- [ ] Aplicación funcional en un solo archivo.
- [ ] El modo concentración oculta la barra lateral y herramientas.
- [ ] Los enlaces `[[texto]]` son interactivos.
