Stitch DESIGN.md Synthesis Skill 

5 fuentes·13 abr 2026

Este recurso detalla el funcionamiento de **design-md**, una herramienta diseñada para analizar proyectos de **Stitch** y transformarlos en guías de diseño semánticas. El sistema utiliza un servidor **MCP** para extraer metadatos, códigos técnicos y activos visuales, traduciendo valores complejos como clases de **Tailwind** a un lenguaje descriptivo y natural. El objetivo principal es generar un archivo **DESIGN.md** que actúe como la fuente única de verdad para mantener la coherencia estética en futuras generaciones de pantallas. Este documento organiza elementos clave como la **atmósfera visual**, la paleta de colores con códigos **hexadecimales** y los principios de diseño de componentes. De esta manera, se facilita la creación de interfaces alineadas con el sistema visual original mediante instrucciones precisas y funcionales. Por último, la guía enfatiza evitar tecnicismos aislados, promoviendo en su lugar una descripción rica que explique tanto la apariencia como el **propósito** de cada elemento.

¿Qué es un archivo DESIGN.md y para qué sirve?

¿Cómo se extraen los tokens de diseño de un proyecto?

Enséñame a definir la atmósfera de un diseño profesionalmente.

Hoy • 9:36 a.m. 

¿Cómo se extraen los tokens de diseño de un proyecto?

La extracción de tokens de diseño de un proyecto se puede realizar mediante herramientas automatizadas que analizan el código fuente y los activos visuales, o a través de procesos específicos dentro de plataformas de diseño como Stitch.

A continuación, se detallan los métodos principales según las fuentes:

1. Extracción mediante la habilidad `design-md` (Proyectos de Stitch)

Para proyectos que utilizan **Stitch**, existe una habilidad específica diseñada para analizar proyectos y generar archivos `DESIGN.md` que actúan como la "fuente de verdad" de los tokens de diseño. El proceso técnico sigue estos pasos:

- **Recuperación de metadatos:** Se utilizan herramientas del servidor MCP de Stitch para listar proyectos e identificar el ID del proyecto y de las pantallas específicas.

- **Obtención de activos:** Se descarga el código fuente HTML/CSS y las capturas de pantalla de las interfaces diseñadas.

- **Análisis técnico:** Se analiza el HTML para extraer **clases de Tailwind**, CSS personalizado y patrones de componentes.

- **Extracción de designTheme:** Se llama a funciones específicas (`get\_project`) para obtener el objeto de tema de diseño, que incluye el modo de color, fuentes, redondez de bordes y colores personalizados.

- **Traducción semántica:** Los valores técnicos se convierten a un lenguaje descriptivo. Por ejemplo, un valor de `rounded-full` se traduce como "forma de píldora" y los códigos hexadecimales se asocian a nombres descriptivos y roles funcionales.

2. Herramientas de extracción desde sitios web y Figma

Existen diversas herramientas en la comunidad que permiten extraer tokens directamente desde URLs o archivos de diseño:

- **Desde cualquier sitio web:** Herramientas como `dembrandt` o `brandmd` permiten extraer el sistema de diseño de cualquier sitio web (incluyendo logos, colores, tipografía y bordes) con un solo comando. Otra opción es `design-distill`, que destila estos elementos en un formato compatible con Stitch.

- **Desde Figma:** El repositorio `figma-design-system-to-design-md` permite convertir los tokens de diseño de Figma directamente en un archivo estructurado `DESIGN.md` para ser usado por agentes de IA.

- **Sin llamadas a IA:** Herramientas como `oh-my-design` generan estos archivos a partir de sistemas de diseño de empresas reales mediante un asistente interactivo, permitiendo exportar CSS para `shadcn/ui`.

3. Uso de servidores MCP (Model Context Protocol)

El servidor **DESIGNmd MCP** permite a las herramientas de codificación por IA buscar y descargar sistemas de diseño directamente. Una vez instalado, se pueden realizar peticiones como:

- Descargar sistemas de diseño específicos y guardarlos localmente como archivos de referencia.

- Buscar sistemas de diseño con características técnicas concretas (por ejemplo, "colores de Tailwind") para extraer sus tokens y aplicarlos a un nuevo proyecto.

Elementos clave que se extraen

Independientemente del método, la extracción de tokens suele centrarse en cinco pilares:

1. **Paleta de colores:** Identificación de códigos hexadecimales y sus roles funcionales.

2. **Geometría y forma:** Traducción de valores de `border-radius` (bordes redondeados).

3. **Tipografía:** Fuentes y escalas tipográficas.

4. **Profundidad y elevación:** Calidad y presencia de sombras (estilo visual).

5. **Atmósfera:** Descripción del "vibe" o estado de ánimo general del diseño (ej. "Minimalista", "Denso").

¿Cómo instalo el servidor DESIGNmd MCP?

¿Qué contiene exactamente un archivo DESIGN.md?

¿Cómo puedo convertir un diseño de Figma a DESIGN.md?

¿Cómo instalo el servidor DESIGNmd MCP?

Para instalar el **servidor DESIGNmd MCP** en tu herramienta de codificación con IA, debes seguir estos pasos basados en las fuentes:

1. **Obtener una clave de API:** Es necesario crear una **API key gratuita** para poder descargar sistemas de diseño, ver contenido, subir o eliminar archivos a través del MCP. Sin embargo, las funciones de búsqueda y navegación funcionan sin necesidad de esta clave.

2. **Configurar la herramienta de IA:** Debes añadir el servidor MCP al archivo de configuración de tu herramienta específica:

   - **Cursor:** Edita el archivo `.cursor/mcp.json`.

   - **Antigravity:** Edita el archivo `~/.gemini/antigravity/mcp\_config.json`.

   - **Claude Code:** Utiliza el comando de instalación o copia la configuración correspondiente dentro de la herramienta.

3. **Verificación de la instalación:** Una vez instalado, el servidor añade aproximadamente 7 herramientas y 2K tokens al contexto de tu IA. Podrás ejecutar comandos directamente en el chat como:

   - *"Search DESIGNmd for a dark fintech design system"*.

   - *"Download the Neon Fintech design system and save it as DESIGN.md"*.

Por otro lado, si lo que buscas es instalar la **habilidad específica design-md** para analizar proyectos de **Stitch** (que es un proceso distinto al servidor MCP general mencionado arriba), se realiza mediante el siguiente comando de terminal: `$ npx skills add https://github.com/google-labs-code/stitch-skills --skill design-md`. Esta habilidad requiere acceso previo al servidor MCP de Stitch y al menos una pantalla diseñada en un proyecto de Stitch.

¿Qué herramientas de IA son compatibles con el servidor?

¿Cómo obtengo la clave de API gratuita?

¿Qué comandos puedo usar una vez instalado?

como puedo integrar stitich a gemini gli

Para integrar **Stitch** a **Gemini CLI**, debes instalar y configurar la extensión oficial que permite interactuar con el servidor MCP (Model Context Protocol) de Stitch mediante comandos de lenguaje natural.

A continuación, se detallan los pasos para realizar la integración:

1. Requisitos previos

Antes de comenzar, asegúrate de tener instalados los siguientes componentes:

- **Gemini CLI:** Debes contar con la versión **v0.19.0 o superior**.

- **gcloud CLI (Opcional):** Recomendado si prefieres utilizar la autenticación mediante Application Default Credentials (ADC) en lugar de una clave de API.

2. Configuración de la Autenticación

La extensión admite dos métodos para conectarse de forma segura:

- **Método 1: Clave de API (Recomendado por su sencillez):**

  1. Ingresa a la aplicación web de **Stitch**.

  2. Haz clic en tu icono de perfil y selecciona **"Stitch Settings"**.

  3. Ve a la sección **"API Keys"** y haz clic en **"Create Key"**.

  4. Copia la clave generada para usarla en la configuración de la extensión en tu terminal.

- **Método 2: Application Default Credentials (ADC):**

  1. Requiere iniciar sesión en Google Cloud (`gcloud auth login`) y configurar un ID de proyecto específico donde el servicio de Stitch MCP esté habilitado.

3. Instalación de la Extensión

Aunque las fuentes no muestran el comando exacto (indicado como "Copy" en el documento), el proceso general para las extensiones de Gemini CLI implica ejecutar el comando de instalación proporcionado en el repositorio oficial de la extensión de Stitch.

4. Uso de Stitch desde la terminal

Una vez integrada, puedes lanzar Gemini CLI con la extensión habilitada y utilizar el prefijo **/stitch** para tus peticiones. Algunas acciones disponibles son:

- **Listar proyectos:** Ver todos tus proyectos de diseño actuales.

- **Detalles del proyecto:** Obtener información técnica de un proyecto específico.

- **Recuperar pantallas:** Acceder a todas las pantallas diseñadas dentro de un proyecto.

- **Generar pantallas:** Crear nuevas interfaces a partir de un prompt de texto utilizando modelos como **Gemini 1.5 Pro o Flash**.

- **Descargar activos:** Obtener archivos HTML, CSS e imágenes directamente desde la línea de comandos.

Si además deseas analizar técnicamente tus diseños para extraer tokens, puedes añadir la habilidad específica de diseño ejecutando: `$ npx skills add https://github.com/google-labs-code/stitch-skills --skill design-md`.

¿Cómo puedo listar mis proyectos de Stitch desde la terminal?

¿Qué comandos uso para generar una pantalla con Gemini CLI?

¿Cuál es la diferencia entre autenticación por API Key y ADC?

explica a fondo el mode mcp de stitch, y como desde una metodologia sdd paso de un promt a una interfaz completa y coherente

El modo **Stitch MCP (Model Context Protocol)** y la metodología de diseño semántico permiten transformar una idea abstracta en una interfaz funcional y visualmente coherente mediante el uso de agentes de IA.

El Modo MCP de Stitch a Fondo

El servidor MCP de Stitch actúa como un puente que permite a las herramientas de codificación por IA interactuar con tus proyectos de diseño utilizando **lenguaje natural**.

- **Capacidades Principales:** A través de este protocolo, la IA puede **listar proyectos**, obtener detalles técnicos, acceder a todas las pantallas diseñadas y descargar activos como imágenes o archivos HTML/CSS.

- **Generación de Interfaces:** Su función más potente es la capacidad de **generar nuevas pantallas directamente desde un prompt de texto**, utilizando modelos avanzados como Gemini 1.5 Pro o Flash.

- **Integración de Herramientas:** El servidor añade un conjunto de herramientas al contexto de la IA (aproximadamente 2K tokens), permitiéndole realizar búsquedas en sistemas de diseño y aplicar esos estilos a código nuevo.

-------------------------------------------------------------------------------- 

Metodología de Diseño Semántico (paso de prompt a interfaz)

Para lograr una interfaz coherente, no basta con un prompt genérico; se utiliza una metodología basada en un archivo **DESIGN.md**, que actúa como la **"fuente de verdad" semántica** para la IA. El proceso se divide en las siguientes etapas:

1. Análisis y Extracción (La base del SDD)

Primero, se analiza un diseño existente (o una referencia) para extraer sus patrones visuales. La habilidad `design-md` de Stitch automatiza esto recuperando metadatos de pantalla y analizando el código HTML para identificar clases de Tailwind y estilos CSS.

2. Traducción Semántica

La clave de la coherencia es convertir valores técnicos en **descripciones naturales evocadoras** que la IA pueda "entender" conceptualmente:

- **Atmósfera:** Se define el "vibe" general con adjetivos como "Aireado", "Denso" o "Minimalista".

- **Paleta de Colores:** Se asignan nombres descriptivos (ej. "Azul Abismo") junto a su código hexadecimal y, lo más importante, su **rol funcional** (ej. "usado para acciones primarias").

- **Geometría:** Valores como `rounded-lg` se traducen a "bordes sutilmente redondeados".

- **Profundidad:** Se describe la calidad de las sombras, como "sombras difusas casi imperceptibles".

3. Creación del "Source of Truth"

Toda esta información se organiza en un archivo estructurado llamado **DESIGN.md**. Este documento elimina la ambigüedad, asegurando que cuando pidas una "nueva pantalla de perfil", la IA no invente estilos, sino que consulte este archivo para aplicar los colores, radios de borde y espaciados correctos.

4. Generación de la Interfaz Coherente

Finalmente, al enviar el prompt a Stitch (ej. `/stitch generate a checkout screen`), el agente de IA utiliza el `DESIGN.md` como guía. El resultado es una interfaz que no solo cumple con la funcionalidad solicitada, sino que mantiene una **coherencia visual total** con el resto del proyecto, ya que Stitch interpreta las descripciones visuales apoyadas por los valores técnicos específicos definidos previamente.

Esta metodología evita los errores comunes de usar jerga técnica sin traducir o ser demasiado vago en las instrucciones, lo que garantiza que el diseño generado sea profesional y alineado a la marca.

¿Cómo puedo descargar un sistema de diseño usando DESIGNmd MCP?

¿Qué herramientas automatizadas extraen tokens desde una URL web?

¿Cómo se estructura un archivo DESIGN.md para que sea efectivo?

¿Cómo puedo descargar un sistema de diseño usando DESIGNmd MCP?

Para descargar un sistema de diseño utilizando el servidor **DESIGNmd MCP**, debes seguir estos pasos principales:

1. Obtener una clave de API

Para realizar la descarga (a diferencia de solo buscar o navegar), es obligatorio contar con una **clave de API gratuita**. Puedes crear esta clave directamente en el sitio web de DESIGNmd.

2. Configurar el servidor MCP

Una vez que tengas la clave, debes asegurarte de que el servidor DESIGNmd MCP esté instalado en tu herramienta de IA (como Cursor, Claude Code o Antigravity) incluyendo dicha clave en el archivo de configuración correspondiente.

3. Ejecutar el comando de descarga

Con el servidor configurado, puedes pedirle a tu agente de IA que realice la descarga mediante lenguaje natural. Algunos ejemplos de prompts efectivos son:

- **"Download the \[Nombre del Sistema\] design system and save it as DESIGN.md"**.

- **"Find a minimal SaaS design system with Tailwind colors and download it"**.

Detalles importantes del proceso

- **Formato de salida:** El sistema de diseño se descarga y se guarda directamente en tu proyecto como un archivo **DESIGN.md**.

- **Contenido:** El servidor permite que tu herramienta de IA acceda al contenido completo del sistema de diseño sin necesidad de visitar manualmente el sitio web.

- **Restricciones:** Mientras que las funciones de búsqueda y exploración son abiertas, las funciones de **descarga, visualización de contenido, subida y eliminación** requieren obligatoriamente la clave de API activa.

¿Cómo puedo conseguir una clave de API gratuita?

¿Qué herramientas incluye el servidor DESIGNmd MCP?

¿Puedo usarlo en Cursor sin una clave de API?

¿Qué herramientas incluye el servidor DESIGNmd MCP?

El servidor **DESIGNmd MCP** es una herramienta ligera que incluye un total de **7 herramientas** diseñadas para que los agentes de IA puedan gestionar sistemas de diseño directamente desde el editor de código.

De acuerdo con las fuentes, estas herramientas permiten realizar las siguientes acciones principales:

- **Búsqueda (Search):** Permite localizar sistemas de diseño específicos basados en criterios como estilo o tecnología (por ejemplo, "fintech oscuro" o "SaaS minimalista con colores de Tailwind").

- **Exploración (Browse):** Sirve para visualizar sistemas de diseño que son tendencia en la plataforma.

- **Descarga (Download):** Facilita la obtención de un sistema de diseño completo para guardarlo localmente en el proyecto como un archivo `DESIGN.md`.

- **Visualización de contenido:** Permite a la IA leer el contenido de los sistemas de diseño directamente.

- **Carga y Gestión (Upload/Delete):** Incluye funciones para que el usuario pueda subir sus propios archivos `DESIGN.md` al servidor o eliminar sistemas de diseño antiguos.

- **Consulta de Metadatos:** Permite preguntar por información técnica del catálogo, como qué etiquetas (tags) están disponibles para categorizar los diseños.

Es importante destacar que, aunque la búsqueda y la exploración son funciones abiertas, el uso de las herramientas de **descarga, visualización, carga y eliminación requiere obligatoriamente una clave de API gratuita**. En total, la integración de estas herramientas añade aproximadamente **2,000 tokens** al contexto de la IA.

¿Cómo se estructura un archivo DESIGN.md?

¿Qué comandos usa la habilidad design-md?

¿Cómo se obtienen las API Keys de DESIGNmd?

¿Qué comandos usa la habilidad design-md?

La habilidad **design-md** (de `google-labs-code/stitch-skills`) no funciona mediante comandos de terminal tradicionales una vez instalada, sino que instruye a un agente de IA para que ejecute una serie de herramientas del **servidor MCP de Stitch** para analizar un proyecto.

A continuación se detallan los comandos (herramientas MCP) que la habilidad utiliza internamente y los comandos de instalación:

1. Comandos de Instalación

Para añadir esta habilidad a tu entorno de trabajo, se utiliza el siguiente comando de terminal:

- `$ npx skills add https://github.com/google-labs-code/stitch-skills --skill design-md`.

2. Herramientas MCP que utiliza la habilidad

Cuando la habilidad está activa, el agente de IA ejecuta estos comandos a través del protocolo MCP para extraer los tokens de diseño:

- **list\_tools**: Se usa primero para descubrir el prefijo del servidor (ej. `mcp\_stitch:`).

- **list\_projects**: Recupera todos los proyectos del usuario para identificar el ID del proyecto objetivo.

- **list\_screens**: Obtiene la lista de pantallas dentro del proyecto para que el agente elija cuál analizar.

- **get\_screen**: Extrae metadatos críticos de una pantalla específica, incluyendo las URLs de descarga del código HTML y capturas de pantalla.

- **web\_fetch** **o read\_url\_content**: Comandos externos que el agente usa para descargar y leer el código fuente HTML/CSS de la pantalla.

- **get\_project**: Recupera el objeto `designTheme`, que contiene información técnica sobre el modo de color, fuentes, redondez de bordes y colores personalizados.

3. Comandos Relacionados (CLI de TypeUI)

Si estás utilizando **TypeUI** (otra herramienta mencionada en las fuentes para gestionar archivos `design-md`), los comandos disponibles en su interfaz de línea de comandos son:

- **generate**: Inicia prompts interactivos para generar archivos de habilidades de diseño.

- **update**: Actualiza el contenido gestionado en los archivos generados.

- **pull \<slug\>**: Descarga una habilidad específica de un registro público.

- **list**: Muestra las especificaciones de diseño disponibles en el registro para su descarga automática.

En resumen, mientras que **TypeUI** tiene comandos CLI directos para el usuario, la habilidad **design-md** de Stitch es un conjunto de instrucciones que automatiza el uso de herramientas de recuperación y análisis de datos para generar un archivo `DESIGN.md` coherente.

¿Qué secciones debe tener un archivo DESIGN.md?

¿Cómo funciona el comando npx skills add?

¿Qué es TypeUI y en qué se diferencia de Stitch?

¿Qué es TypeUI y en qué se diferencia de Stitch?

**TypeUI** y **Stitch** son herramientas complementarias dentro del ecosistema de diseño asistido por IA, pero cumplen funciones distintas: una se enfoca en la creación de instrucciones (habilidades) y la otra en la generación y gestión de interfaces reales.

¿Qué es TypeUI?

**TypeUI** es una interfaz de línea de comandos (CLI) de código abierto diseñada para **generar, actualizar y descargar archivos de "habilidades"** (usualmente archivos `skill.md` o `DESIGN.md`). Estos archivos contienen especificaciones detalladas de un sistema de diseño para instruir a agentes de IA y modelos de lenguaje (LLM) sobre cómo deben construir interfaces siguiendo una estética específica.

Entre sus características principales destacan:

- **Generación guiada:** Incluye un asistente interactivo para definir la misión, la marca, las bases de estilo (colores, tipografía) y las reglas de accesibilidad.

- **Registro público:** Permite descargar ("pull") especificaciones de sistemas de diseño ya existentes desde un repositorio comunitario.

- **Estructura semántica:** Organiza la información en secciones como "Atmósfera", "Geometría" y "Comportamiento esperado" para que la IA tome decisiones coherentes.

¿Qué es Stitch?

**Stitch** es una plataforma completa de **diseño de UI/UX y generación de código potenciada por IA**. A diferencia de TypeUI, Stitch no solo gestiona la documentación, sino que es el entorno donde se crean y almacenan los proyectos de diseño reales.

Sus funciones principales incluyen:

- **Generación de pantallas:** Crea interfaces completas (HTML/CSS) a partir de prompts de texto usando modelos como Gemini.

- **Gestión de activos:** Permite listar proyectos, ver detalles técnicos de pantallas y descargar activos como imágenes y código fuente.

- **Servidor MCP:** Ofrece un protocolo para que las herramientas de IA accedan directamente a los metadatos y activos de los proyectos diseñados.

Diferencias clave entre TypeUI y Stitch

| **Característica** | **TypeUI** | **Stitch** |
| :-: | :-: | :-: |
| **Naturaleza** | Herramienta CLI de utilidad para gestionar archivos de especificación. | Plataforma de diseño y motor de generación de código. |
| **Función Principal** | Crear la **"fuente de verdad"** (instrucciones) para que la IA sepa cómo diseñar. | **Ejecutar el diseño** y proporcionar los activos técnicos de un proyecto. |
| **Producto Final** | Un archivo Markdown (`DESIGN.md`) con reglas de diseño semántico. | Pantallas funcionales, archivos HTML/CSS y activos visuales. |
| **Uso de IA** | Puede funcionar sin llamadas a IA (wizard interactivo) o para alimentar a una IA. | Utiliza modelos como Gemini para interpretar prompts y generar código. |
| **Integración** | Se usa para preparar el contexto del agente antes de programar. | Se conecta mediante MCP para que el agente extraiga datos de un proyecto real. |

En resumen, podrías usar **TypeUI** para definir las reglas de tu sistema de diseño en un archivo de referencia y luego usar **Stitch** (junto con su servidor MCP) para generar pantallas que sigan esas reglas basándose en un proyecto existente.

¿Cómo uso el asistente interactivo de TypeUI?

¿Qué herramientas de Stitch requieren Gemini 1.5 Pro?

Dame ejemplos de promts para generar pantallas en Stitch

disena una cadena de procesos para aprovechar tanto stitich como typeui, desde el promt hasta la salida

Para aprovechar al máximo la combinación de **TypeUI** y **Stitch**, se puede diseñar una cadena de procesos que combine la definición estratégica del diseño con la generación técnica de interfaces. Esta metodología asegura que el resultado final sea visualmente coherente y técnicamente funcional.

Aquí tienes la cadena de procesos propuesta, desde el prompt inicial hasta la salida:

1. Definición de la Misión y Marca (TypeUI)

El proceso comienza utilizando **TypeUI** para establecer las bases semánticas del diseño. En lugar de ir directamente al código, primero defines qué quieres construir.

- **Acción:** Ejecutas `npx typeui.sh generate` para iniciar un asistente interactivo.

- **Entrada:** Respondes a los prompts sobre la **misión** del producto, el contexto de la **marca** y la **atmósfera** deseada (ej. "Mínimalista", "Denso").

- **Resultado:** Se genera un archivo `DESIGN.md` que actúa como la "fuente de verdad" instruccional para la IA.

2. Extracción de Tokens de Diseño (Stitch + design-md)

Si ya tienes una pantalla base o quieres basarte en un proyecto existente en Stitch, utilizas la habilidad **design-md** para sincronizar la teoría con la práctica.

- **Acción:** Instalas la habilidad con `$ npx skills add https://github.com/google-labs-code/stitch-skills --skill design-md`.

- **Proceso técnico:** La IA utiliza el servidor MCP de Stitch para buscar tu proyecto y recuperar los metadatos de las pantallas existentes.

- **Traducción:** La herramienta traduce valores técnicos (como clases de Tailwind o códigos hexadecimales) a descripciones naturales evocadoras en tu archivo `DESIGN.md`.

3. Integración del Contexto (Archivo DESIGN.md)

En este punto, tu archivo `DESIGN.md` contiene tanto la visión estratégica (de TypeUI) como los patrones visuales reales (de Stitch).

- **Contenido clave:** El archivo ahora tiene mapeada la **geometría** (ej. "bordes sutilmente redondeados" en lugar de `rounded-lg`), la **paleta de colores** funcional y las reglas de **comportamiento esperado**.

- **Función:** Este documento elimina la ambigüedad para el agente de IA, asegurando que cualquier nueva interfaz "hable el mismo idioma" visual.

4. Generación de Interfaz Coherente (Stitch MCP)

Con la "fuente de verdad" establecida, utilizas el servidor MCP de **Stitch** para generar la salida técnica.

- **Acción:** A través de herramientas como **Gemini CLI** con la extensión de Stitch, envías el prompt final.

- **Comando:** `/stitch generate new screens \[prompt detallado\]`.

- **Inteligencia de diseño:** El agente de IA consulta el archivo `DESIGN.md` generado previamente para aplicar los colores exactos, estilos de componentes y jerarquías documentadas.

5. Salida y Entrega

El resultado final es una interfaz lista para producción que mantiene una coherencia total con el sistema de diseño.

- **Activos generados:** Stitch entrega el código **HTML/CSS** funcional y las capturas de pantalla de la nueva interfaz.

- **Refinamiento:** Puedes usar el comando `/stitch enhance a prompt` para iterar sobre la salida o descargar los activos directamente para integrarlos en tu entorno de desarrollo.

**Resumen del flujo:**

1. **TypeUI:** Crea las reglas (Estrategia).

2. **design-md:** Sincroniza con diseños reales (Tokens).

3. **DESIGN.md:** Consolida el contexto (Fuente de Verdad).

4. **Stitch MCP:** Genera la UI basada en el contexto (Producción).

¿Qué secciones incluye el archivo DESIGN.md generado?

¿Cómo puedo usar TypeUI Pro y qué beneficios ofrece?

¿Cómo se configura la autenticación ADC para la extensión?

disena una cadena de procesos para aprovechar tanto stitich como typeui, desde el promt hasta la salida bajo el esquema de trabajo sdd

Bajo el esquema de **Semantic Design Development (SDD)**, la integración de **Stitch** y **TypeUI** permite crear un flujo de trabajo donde la inteligencia artificial no solo genera código, sino que "entiende" y aplica un sistema de diseño coherente.

A continuación, se detalla la cadena de procesos desde el prompt conceptual hasta la salida técnica:

1. Definición Estratégica con TypeUI

El proceso inicia estableciendo la visión del diseño utilizando **TypeUI** para evitar la ambigüedad técnica inicial.

- **Acción:** Ejecutar `npx typeui.sh generate` para iniciar el asistente interactivo.

- **Proceso SDD:** Se definen secciones críticas como la **Misión**, el contexto de **Marca** y el **Tono de escritura**.

- **Salida:** Un archivo base `DESIGN.md` (o `skill.md`) que establece las reglas de comportamiento y la "atmósfera" deseada (ej. "Minimalista" o "Utilitaria").

2. Extracción y Sincronización con Stitch (`design-md`)

Para que el sistema sea realista, se deben extraer tokens de diseños existentes en **Stitch** mediante la habilidad `design-md`.

- **Acción:** La IA utiliza herramientas MCP de Stitch (`list\_projects`, `get\_screen`) para recuperar metadatos y código HTML/CSS.

- **Traducción Semántica:** Se transforman los valores técnicos en descripciones evocadoras:

  - **Geometría:** `rounded-full` se traduce como "forma de píldora".

  - **Color:** Los códigos hexadecimales se asocian a nombres descriptivos y **roles funcionales** (ej. "Azul Abismo (\#1A2B3C) para acciones primarias").

- **Consolidación:** Estos tokens se inyectan en el archivo `DESIGN.md` creado en el paso anterior, convirtiéndolo en la **fuente de verdad** final.

3. Enriquecimiento mediante el Registro (Opcional)

Si se desea complementar el sistema con patrones de la industria, se puede recurrir al registro de **TypeUI** o al servidor **DESIGNmd MCP**.

- **Comando:** `npx typeui.sh pull \<slug\>` para traer especificaciones de sistemas de diseño populares.

- **Búsqueda:** Utilizar el servidor MCP para buscar sistemas similares (ej. "fintech oscuro") y descargar sus tokens directamente al archivo de referencia.

4. Generación de Interfaz con Stitch MCP

Con la "fuente de verdad" consolidada, se procede a la generación de la interfaz mediante lenguaje natural.

- **Prompt:** Utilizar el prefijo `/stitch generate new screens` dentro de Gemini CLI o herramientas compatibles.

- **Ejecución SDD:** El agente de IA lee el archivo `DESIGN.md`. Al solicitar una "pantalla de pago", la IA ya no adivina los estilos; consulta las reglas de **Jerarquía**, **Atmósfera** y **Geometría** documentadas para asegurar la coherencia total.

5. Salida y Refinamiento de Activos

La fase final entrega los componentes listos para ser implementados.

- **Activos Técnicos:** Descarga de archivos HTML, CSS e imágenes mediante el comando `download\_assets` de Stitch.

- **Puerta de Calidad:** Se validan los resultados contra los **Quality Gates** definidos en el archivo de TypeUI para asegurar que el código cumple con los estándares de accesibilidad y diseño establecidos.

**Resumen del flujo SDD:**

1. **TypeUI:** Crea la estrategia y visión (El "Por qué").

2. **design-md:** Extrae tokens reales de Stitch (El "Qué").

3. **DESIGN.md:** Consolida la fuente de verdad semántica.

4. **Stitch Extension:** Genera la interfaz final basada en el contexto (El "Cómo").

