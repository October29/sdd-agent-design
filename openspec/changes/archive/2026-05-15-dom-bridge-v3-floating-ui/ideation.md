# Ideation: dom-bridge-v3-floating-ui

## 1. Variantes Propuestas
### [A] The Pop-up Console (Seleccionada)
- **Descripción**: Al recibir la respuesta de la IA, el servidor guarda el texto en `/tmp/dom-bridge-last.txt` y lanza una instancia de Alacritty con la clase `dom-bridge-pop`. La terminal ejecuta un script que muestra el contenido con `glow` (si está disponible) o `cat`, y espera una tecla para cerrarse.
- **Pros**: 100% de visibilidad garantizada. Soporta scroll y copiado de texto nativo. Estética Linux/Hacker coherente.
- **Cons**: Requiere una regla de ventana en el WM para no abrirse como ventana completa (tiling).

### [B] The Sidebar Script
- **Descripción**: Enviar la respuesta a una barra lateral tipo Waybar o una notificación persistente tipo Mako que no desaparezca.
- **Cons**: Menos flexible que una terminal completa para leer textos largos.

## 2. Decisión y Justificación
- **Seleccionada**: **Variante A (The Pop-up Console)**.
- **Por qué**: Es la petición directa del usuario y resuelve el fallo de las notificaciones de la V2. Proporciona un contenedor de UI robusto y familiar.

## 3. Semillas de Lógica y Tokens
- **Clase de Ventana**: `dom-bridge-pop`
- **Comando de Lanzamiento**: `alacritty --class dom-bridge-pop -e bash -c "..."`
- **Regla Hyprland**: `windowrule = float, ^(dom-bridge-pop)$`
- **Script de Cierre**: `read -n 1 -s -r -p "Presiona cualquier tecla para cerrar..."`

## 4. Gate Habilitado
- [x] T3: Idear completado. Habilita T3: Spec & Design.
