# Diseño Técnico: Landing Page SaaS

## Dominio: Design & Spec
## Skills: `sdd-design` + `sdd-spec`

---

## Arquitectura de Componentes

```
LandingPage (route)
├── Navbar (sticky)
│   ├── Logo
│   ├── Nav links (Features, Pricing, FAQ)
│   └── CTAs (Login, Get Started)
├── HeroSection
│   ├── Headline
│   ├── Subheadline
│   ├── CTAGroup (Primary + Secondary)
│   └── DashboardMockup
├── LogoCloud
│   └── ClientLogos (5 logos)
├── FeaturesSection
│   └── FeatureCard ×3
│       ├── Icon
│       ├── Title
│       └── Description
├── DemoSection
│   ├── SectionHeader
│   └── InteractiveDashboard (iframe/embed)
├── TestimonialsSection
│   └── TestimonialCard ×3
│       ├── Quote
│       ├── Avatar
│       └── Attribution
├── PricingSection
│   └── PricingTeaser
├── FAQSection
│   └── FAQItem ×5 (accordion)
├── FooterCTA
│   ├── Headline
│   ├── EmailForm
│   └── TrustBadges
└── Footer
    ├── Links (Product, Company, Legal)
    └── Social links
```

---

## Stack Técnico

| Capa | Tecnología | Justificación |
|------|------------|---------------|
| Framework | Next.js 14 (App Router) | SSR, SEO, performance |
| Styling | Tailwind CSS | Design tokens de Stitch |
| Animations | Framer Motion | Smooth, declarative |
| Icons | Lucide React | Consistente, tree-shakeable |
| Forms | React Hook Form + Zod | Validación robusta |

---

## Performance Strategy

1. **Imágenes**: Next.js Image component (WebP, lazy)
2. **Fonts**: next/font (Inter) con subsetting
3. **Animations**: GPU-accelerated (transform, opacity)
4. **Code split**: Sections lazy loaded below fold
5. **Analytics**: Vercel Analytics (lightweight)

---

## Especificación Funcional

### RQ-001: Hero Section

**Dado** que el usuario carga la página  
**Cuando** ve el hero  
**Entonces**:
- Headline es H1, max 60 caracteres
- Subheadline explica valor en 1 oración
- 2 botones visibles: "Start Free Trial" (primary), "View Demo" (secondary)
- Screenshot del dashboard con glow effect

**Animación:**
- Fade in + slide up de texto (stagger 0.1s)
- Screenshot scale from 0.95 to 1 + fade in

### RQ-002: Navigation

**Dado** que el usuario scrollea  
**Cuando** pasa el hero  
**Entonces** navbar se vuelve sticky con blur backdrop

**Dado** que viewport < 768px  
**Entonces** menú hamburguesa con drawer

### RQ-003: Logo Cloud

**Dado** que hay logos de clientes  
**Entonces** se muestran en gris y hover a color  
**Y** son clickeables a casos de estudio

### RQ-004: Features

**Dado** que hay 3 features  
**Entonces** están en grid 3 cols (1 en mobile)  
**Y** cada card tiene:
- Icono 24x24, color accent
- Título H3
- Descripción 2 líneas
- Hover: lift + shadow

### RQ-005: Demo Section

**Dado** que el usuario llega a demo  
**Entonces** ve embed del dashboard funcional  
**O** fallback a video/GIF si no carga

**Dado** que es mobile  
**Entonces** se muestra screenshot estático

### RQ-006: Testimonials

**Dado** que hay testimonios  
**Entonces** son carrusel manual (no auto)  
**Y** cada uno tiene:
- Quote 50 palabras máximo
- Avatar real (no stock)
- Nombre + cargo + empresa
- Estrellas 5/5

### RQ-007: Pricing

**Dado** que el usuario ve pricing  
**Entonces** muestra:
- "Starting at $29/month"
- Toggle monthly/yearly
- "See full pricing" link

### RQ-008: FAQ

**Dado** que hay preguntas frecuentes  
**Entonces** son accordion (una abierta a la vez)  
**Y** son indexables para SEO

### RQ-009: Footer CTA

**Dado** que el usuario llega al final  
**Entonces** ve formulario de email  
**Y** al submit, muestra mensaje de éxito  
**Y** envía a /signup con email pre-filled

### RQ-010: Responsive

**Breakpoints:**
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

**Mobile:**
- Hero: stack vertical
- Features: 1 columna
- Demo: screenshot estático
- Nav: hamburger

---

## SEO Requirements

- Title: "Metrics - Analytics for Modern Teams | Start Free Trial"
- Meta description: 160 chars
- OG tags para social sharing
- Structured data: Organization, Product
- Canonical URL
- Sitemap

---

## Analytics Events

| Event | Trigger |
|-------|---------|
| hero_cta_click | Click en "Start Free Trial" |
| demo_cta_click | Click en "View Demo" |
| pricing_click | Click en "See full pricing" |
| footer_submit | Submit de form email |
| faq_expand | Expandir item FAQ |
| scroll_50% | Scroll hasta 50% |
| scroll_90% | Scroll hasta 90% |

---

## Assets Requeridos

| Asset | Tipo | Source |
|-------|------|--------|
| dashboard-screenshot | PNG | Generado |
| client-logos | SVG | Cliente proporciona |
| avatars-testimonios | JPG | Cliente proporciona |
| favicon | ICO/SVG | Generar |
| og-image | PNG | Generar 1200x630 |

---

## Dependencias de Instalación

```bash
npm install framer-motion lucide-react react-hook-form zod
npm install -D @types/node
```

➡️ **Implementation: Crear componentes React con Tailwind**
