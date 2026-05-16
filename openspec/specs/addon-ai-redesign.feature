Feature: Addon.ai Enterprise — Rediseño UI/UX

  Como empresa de consultoría enterprise en IA y desarrollo cloud-native,
  quiero una presencia web profesional y coherente,
  para transmitir confianza y convertir visitantes en leads.

  Scenario: Hero transmite credibilidad y valor inmediato
    Given un visitante llega a la página principal
    When observa el hero section
    Then debe ver: headline claro, subheadline de valor, KPIs prominentes (+30%, 500+, 99.5%)
    And el CTA principal "Solicita tu diagnóstico gratuito" debe ser el elemento más visible
    And el fondo debe usar Azul Abismo (#1A2B3C) para transmitir solidez enterprise

  Scenario: Pilares de especialización son escaneables
    Given el usuario hace scroll a la sección de pilares
    When visualiza los 3 pilares (Software, Data, AI)
    Then cada pilar debe tener: número, título, descripción corta, icono visual
    And los pilares deben estar espaciados con fondo Gris Niebla (#F4F7F9)
    And el usuario debe poder entender la oferta completa en menos de 5 segundos

  Scenario: Paquetes de servicios tienen jerarquía clara
    Given el usuario llega a la sección de servicios
    When visualiza los 4 paquetes (Discovery, Build, Analyze, Operate)
    Then cada paquete debe mostrarse como tarjeta con borde sutil (rounded-xl)
    And el paquete más relevante debe tener destaque visual con Esmeralda (#10B981)
    And cada tarjeta debe tener CTA específico

  Scenario: Casos de éxito muestran impacto medible
    Given el usuario explora casos de éxito
    When ve un caso individual
    Then debe ver: cliente, problema, solución, métrica de resultado
    And las métricas deben usar Esmeralda (#10B981) para resultados positivos
    And debe haber al menos 3 casos visibles sin scroll adicional

  Scenario: Planes de engagement son comparables
    Given el usuario quiere entender cómo trabajar con Addon.ai
    When ve la sección de planes (F1, F2, F3)
    Then debe ver una tabla comparativa de 3 columnas
    And el plan intermedio (F2) debe tener destaque visual
    And cada plan debe incluir: precio, duración, entregables, CTA

  Scenario: Contacto es accesible y sin fricción
    Given el usuario está convencido y quiere contactar
    When busca cómo contactar
    Then debe encontrar email, teléfono y ubicación en el footer
    And el CTA de diagnóstico gratuito debe repetirse antes del footer
    And los links sociales (LinkedIn, GitHub) deben ser accesibles

  Scenario: Navegación es intuitiva y consistente
    Given el usuario en cualquier punto de la página
    When quiere navegar a otra sección
    Then debe ver el header sticky con links a todas las secciones principales
    And el scroll entre secciones debe ser suave
    And el header debe usar Azul Abismo (#1A2B3C) con texto Blanco Puro (#FFFFFF)

  Scenario: Diseño es consistente con DESIGN.md
    Given cualquier pantalla generada
    Then los bordes deben ser sutilmente redondeados (rounded-xl / 12px)
    And las sombras deben ser difusas e imperceptibles
    And la tipografía debe ser sans-serif moderna (Inter/Geist) semibold para titulares
    And no debe haber más de 2 colores de acento por sección
