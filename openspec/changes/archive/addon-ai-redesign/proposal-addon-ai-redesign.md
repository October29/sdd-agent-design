# Proposal: Addon.ai Enterprise — Rediseño UI/UX

## Problema identificado

La página actual de Addon.ai es funcional y rica en contenido, pero tiene problemas de diseño:

1. **Sin identidad visual consistente** — No hay paleta de colores definida ni sistema de diseño
2. **Densidad excesiva** — 11 secciones de contenido generan fatiga cognitiva
3. **Jerarquía visual débil** — Todo compite por atención sin diferenciación clara
4. **Sin coherencia con fintech/profesional** — La empresa vende servicios enterprise de alto valor pero su presencia web no transmite la confianza que promete
5. **CTAs dispersos** — Múltiples botones sin priorización visual clara

## Visión

Rediseñar la experiencia web de Addon.ai aplicando el sistema de diseño semántico del proyecto (DESIGN.md) con:

- **Atmósfera financiera**: Espacio generoso, tipografía sólida, colores funcionales
- **Jerarquía clara**: Hero potente → Solución → Servicios → Casos → Contacto
- **Confianza enterprise**: KPIs prominentes, casos con datos reales, planes transparentes
- **Paleta funcional**: Usar Azul Abismo (#1A2B3C) como color primario, Esmeralda (#10B981) para CTAs positivos

## Referencia visual

Empresa: Consultoría de IA y desarrollo cloud-native enterprise
Tagline: "El puente hacia la eficiencia inteligente"
Métricas clave: +30% optimización, 500+ horas automatizadas, 99.5% uptime

## Módulos afectados

- Hero section (rediseño con KPIs integrados)
- Sección de pilares (simplificar de 3 a layout visual claro)
- Paquetes de servicios (tarjetas con jerarquía)
- Casos de éxito (layout de cards con métricas)
- Planes de engagement (pricing tables)
- Footer (simplificar y organizar)

## Rollback plan

Los cambios son en pantallas generadas por Stitch, no modifican código de producción. 
Rollback = revertir a la versión anterior del diseño en Stitch.
El contenido textual se mantiene igual, solo cambia la presentación visual.
