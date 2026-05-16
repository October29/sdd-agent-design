# Decisión de Solución: Landing Page SaaS

## Dominio: DT Orchestrator
## Skill: `sdd-idear`

---

## Variantes Generadas

### Variante A: Minimalista (Single Page)

**Estructura:**
- Hero con headline + CTA único
- 3 features
- 1 testimonial
- Footer simple

**Pros:**
- Carga ultra-rápida
- Foco absoluto en conversión
- Fácil de A/B testear

**Cons:**
- Poco social proof
- Sin pricing visible
- Puede parecer poco establecido

**Esfuerzo:** Muy bajo (3 días)
**Impacto:** Medio

---

### Variante B: Completa con Demo Interactiva ⭐

**Estructura:**
- Hero con headline + 2 CTAs + screenshot
- Logos de clientes
- 3 features con iconos
- Demo interactiva (embed dashboard)
- 3 testimonios
- Pricing cards
- FAQ
- Footer CTA

**Pros:**
- Social proof en múltiples niveles
- Demo reduce fricción de trial
- Pricing transparente
- SEO con FAQ

**Cons:**
- Más tiempo de implementación
- Requiere mantenimiento del demo

**Esfuerzo:** Medio (8 días)
**Impacto:** Alto

---

### Variante C: Video-Heavy

**Estructura:**
- Hero con video de fondo
- Explainer video prominente
- Story-driven sections
- Mucho motion/animation

**Pros:**
- Engagement emocional alto
- Explica complejidad visualmente

**Cons:**
- Performance impact (video pesa)
- No todos ven videos
- Más costoso de producir

**Esfuerzo:** Alto (15 días)
**Impacto:** Medio-Alto

---

## Decisión

### ✅ **VARIANTE B: Completa con Demo Interactiva**

**Justificación:**
1. **Balance óptimo**: Social proof + demo + pricing
2. **Proven**: Linear, Notion, Vercel usan este patrón
3. **Escalable**: Podemos simplificar luego si needed
4. **SEO**: FAQ atrae tráfico orgánico

---

## User Flow Seleccionado

```
Visitante llega desde Google/Ad
    ↓
Hero: Entiende valor en 5 segundos
    ↓
Logos: "Empresas confían en esto"
    ↓
Features: "Esto resuelve mi problema"
    ↓
Demo: "Esto funciona como dicen"
    ↓
Testimonios: "Otros lo usan y les gusta"
    ↓
Pricing: "Puedo pagar esto"
    ↓
FAQ: "Mis objeciones son respondidas"
    ↓
Footer CTA: "Voy a probarlo"
    ↓
Signup form (email) → Trial activado
```

---

## Secciones Definidas

| # | Sección | Propósito | CTA |
|---|---------|-----------|-----|
| 1 | Hero | Entender valor | Trial / Demo |
| 2 | Logos | Social proof | Ninguno |
| 3 | Features | Educar sobre capacidades | Demo |
| 4 | Demo | Mostrar, no contar | Trial |
| 5 | Testimonios | Confianza | Trial |
| 6 | Pricing | Remover objeción de costo | Trial |
| 7 | FAQ | Remover objeciones | Trial |
| 8 | Footer CTA | Conversión final | Trial |

---

## Criterios de Éxito

1. **Bounce rate** < 40%
2. **Scroll depth** > 70%
3. **CTR a trial** > 5%
4. **Page load** < 2s
5. **Mobile conversion** > 3%

➡️ **Design & Spec: Crear design.md + spec.md detallados**
