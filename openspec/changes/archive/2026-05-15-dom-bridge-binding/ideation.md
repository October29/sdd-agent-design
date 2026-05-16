# Ideation: dom-bridge-binding

## 1. Variantes Propuestas
### [A] Integración Directa (Reemplazo)
- **Atajos**:
    - `SUPER + SHIFT + A`: `bridge-ask` (Reemplaza ChatGPT web).
    - `SUPER + SHIFT + K`: `bridge-clip`.
- **Pros**: Uso de las teclas más naturales.

### [B] Atajos de Lado Derecho
- **Atajos**:
    - `SUPER + SHIFT + I`: `bridge-ask`.
    - `SUPER + SHIFT + P`: `bridge-clip`.
- **Cons**: `SUPER + SHIFT + P` ya está ocupado por Google Photos.

## 2. Decisión y Justificación
- **Seleccionada**: **Variante A**.
- **Por qué**: `bridge-ask` se convertirá en la forma principal de interactuar con la IA, por lo que heredar el atajo de la web app es lógico y reduce la curva de aprendizaje.

## 3. Semillas de Lógica (Lua)
```lua
hl.unbind("SUPER + SHIFT + A")
o.bind("SUPER + SHIFT + A", "IA Ask", "bridge-ask")
o.bind("SUPER + SHIFT + K", "IA Clip", "bridge-clip")
```

## 4. Gate Habilitado
- [x] T3: Idear completado. Habilita T3: Spec & Design.
