# Exploration: dom-bridge-cli

## Current State
Actualmente no existe una integración fluida entre Firefox y la terminal. El usuario debe seleccionar texto, copiarlo, cambiar a la terminal y pegarlo como contexto para su comando de IA. Este proceso rompe el flujo de pensamiento y es propenso a errores de formato.

## Affected Areas
El proyecto se desarrollará en un nuevo espacio aislado para evitar conflictos con los scripts existentes:
- `dom-bridge-cli/extension/` — Nueva extensión Firefox.
- `dom-bridge-cli/server/` — Servidor Node.js nativo.
- `dom-bridge-cli/cli/` — Scripts de integración Bash.
- `dom-bridge-cli/install.sh` — Automatización de despliegue.

## Approaches
### 1. Arquitectura Nativa (Recomendada)
- **Extensión**: Manifest V3 con `host_permissions` para `localhost:7070`. Uso de `innerText` filtrado para extracción limpia.
- **Servidor**: Node.js usando únicamente módulos `http`, `fs`, `path`, `os`. Sin `node_modules`.
- **CLI**: Bash wrappers que inyectan el contexto mediante argumentos o stdin.
- **Pros**: Ligero, sin mantenimiento de dependencias, alta velocidad, integración nativa con CachyOS (systemd).
- **Cons**: Requiere implementación manual de ruteo básico en el servidor.
- **Effort**: Medium (implementación de 3 lenguajes/entornos).

### 2. Arquitectura Basada en MCP (Alternativa)
- **Idea**: Crear un MCP server que actúe como bridge.
- **Pros**: Estandarizado.
- **Cons**: Requiere configuración más compleja del cliente (Gemini CLI), añade capas innecesarias para un bridge local tan simple, depende de ecosistemas externos.
- **Effort**: High.

## Recommendation
Se recomienda la **Arquitectura Nativa** (Opción 1). Es la que mejor se alinea con la simplicidad solicitada ("Zero dependencias npm") y garantiza la mejor experiencia de usuario en CachyOS al integrarse como un servicio de sistema ligero.

## Risks
- **CORS**: La extensión debe tener permisos explícitos en el manifest para hablar con `localhost`.
- **Seguridad**: El servidor debe validar estrictamente que las peticiones vengan de `127.0.0.1`.
- **Firefox Sandboxing**: Asegurar que el `content_script` tenga acceso al DOM necesario sin ser bloqueado por políticas de sitio (CSP). Generalmente, las extensiones tienen privilegios sobre el CSP del sitio.

## Ready for Proposal
Yes — El camino técnico está claro y alineado con la especificación. Podemos proceder a la fase de Ideación (T3) para definir los detalles de implementación de cada módulo.
