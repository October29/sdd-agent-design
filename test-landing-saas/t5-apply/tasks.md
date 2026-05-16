# Tasks: Landing Page SaaS

## Dominio: Implementation
## Skills: `sdd-tasks` + `sdd-apply`

---

## Sprint 1: Setup y Base (Día 1)

### T1.1: Configurar proyecto Next.js
- [ ] `npx create-next-app@latest landing --typescript --tailwind --eslint --app --src-dir`
- [ ] Configurar `next/font` con Inter
- [ ] Agregar metadata base en layout.tsx

### T1.2: Instalar dependencias
- [ ] `framer-motion` - Animaciones
- [ ] `lucide-react` - Iconos
- [ ] `react-hook-form` + `zod` - Formularios

### T1.3: Configurar Tailwind
- [ ] Agregar colores custom del design system
- [ ] Configurar dark mode: 'class'
- [ ] Extender theme con tokens de Stitch

---

## Sprint 2: Layout y Navegación (Día 1-2)

### T2.1: Crear layout base
- [ ] `app/layout.tsx` con fuente Inter
- [ ] ThemeProvider para dark mode
- [ ] Metadata SEO completa

### T2.2: Navbar component
- [ ] `components/Navbar.tsx`
- [ ] Logo + nav links
- [ ] Mobile hamburger menu
- [ ] Sticky on scroll con blur
- [ ] CTAs (Login, Get Started)

### T2.3: Footer component
- [ ] `components/Footer.tsx`
- [ ] Links organizados
- [ ] Social links
- [ ] Copyright

---

## Sprint 3: Hero Section (Día 2)

### T3.1: Hero component
- [ ] `sections/Hero.tsx`
- [ ] Headline H1
- [ ] Subheadline
- [ ] CTAGroup con 2 botones
- [ ] Animaciones Framer Motion

### T3.2: Dashboard mockup
- [ ] Componente visual del dashboard
- [ ] Glow effects
- [ ] Responsive sizing
- [ ] Lazy loading

---

## Sprint 4: Logo Cloud (Día 2)

### T4.1: LogoCloud component
- [ ] `sections/LogoCloud.tsx`
- [ ] 5 logo placeholders
- [ ] Grayscale + color on hover
- [ ] Animación de entrada

---

## Sprint 5: Features (Día 3)

### T5.1: FeatureCard component
- [ ] `components/FeatureCard.tsx`
- [ ] Icon, title, description
- [ ] Hover effects
- [ ] Animaciones

### T5.2: FeaturesSection
- [ ] `sections/Features.tsx`
- [ ] Grid de 3 cards
- [ ] Responsive (1 col mobile)
- [ ] Stagger animations

---

## Sprint 6: Demo Section (Día 3-4)

### T6.1: DemoSection component
- [ ] `sections/Demo.tsx`
- [ ] Section header
- [ ] Dashboard embed/iframe
- [ ] Fallback para mobile

---

## Sprint 7: Testimonios (Día 4)

### T7.1: TestimonialCard component
- [ ] `components/TestimonialCard.tsx`
- [ ] Quote, avatar, attribution
- [ ] Estrellas

### T7.2: TestimonialsSection
- [ ] `sections/Testimonials.tsx`
- [ ] Carrusel manual
- [ ] 3 testimonios

---

## Sprint 8: Pricing y FAQ (Día 5)

### T8.1: PricingSection
- [ ] `sections/Pricing.tsx`
- [ ] Precio teaser
- [ ] Toggle monthly/yearly

### T8.2: FAQSection
- [ ] `sections/FAQ.tsx`
- [ ] Accordion component
- [ ] 5 preguntas
- [ ] Schema markup para SEO

---

## Sprint 9: Footer CTA y Form (Día 5)

### T9.1: FooterCTA component
- [ ] `sections/FooterCTA.tsx`
- [ ] Email form
- [ ] React Hook Form + Zod validation
- [ ] Submit handler
- [ ] Success state

### T9.2: Email capture flow
- [ ] Validación de email
- [ ] Redirección a /signup
- [ ] Analytics event

---

## Sprint 10: Animaciones y Polish (Día 6)

### T10.1: Scroll animations
- [ ] Intersection Observer hook
- [ ] Fade in + slide up sections
- [ ] Stagger children

### T10.2: Micro-interacciones
- [ ] Button hover states
- [ ] Card hover lift
- [ ] Focus states accesibles

---

## Sprint 11: Responsive (Día 6)

### T11.1: Mobile layout
- [ ] Testear en 375px
- [ ] Navbar hamburger funcional
- [ ] Hero stack vertical
- [ ] Features 1 columna

### T11.2: Tablet layout
- [ ] Testear en 768px
- [ ] Features 2 columnas
- [ ] Demo visible

---

## Sprint 12: SEO y Analytics (Día 7)

### T12.1: SEO
- [ ] Meta tags completos
- [ ] OG image
- [ ] Structured data JSON-LD
- [ ] Sitemap

### T12.2: Analytics
- [ ] Vercel Analytics
- [ ] Event tracking setup
- [ ] Conversion tracking

---

## Sprint 13: Testing (Día 7-8)

### T13.1: Functional testing
- [ ] Todos los CTAs funcionan
- [ ] Form validation
- [ ] Responsive breakpoints
- [ ] Theme toggle

### T13.2: Performance
- [ ] Lighthouse score > 90
- [ ] Core Web Vitals
- [ ] Image optimization

---

## Progreso

| Sprint | Tareas | Estado | % |
|--------|--------|--------|---|
| 1 | 3 | ⏳ Pendiente | 0% |
| 2 | 3 | ⏳ Pendiente | 0% |
| 3 | 2 | ⏳ Pendiente | 0% |
| 4 | 1 | ⏳ Pendiente | 0% |
| 5 | 2 | ⏳ Pendiente | 0% |
| 6 | 1 | ⏳ Pendiente | 0% |
| 7 | 2 | ⏳ Pendiente | 0% |
| 8 | 2 | ⏳ Pendiente | 0% |
| 9 | 2 | ⏳ Pendiente | 0% |
| 10 | 2 | ⏳ Pendiente | 0% |
| 11 | 2 | ⏳ Pendiente | 0% |
| 12 | 2 | ⏳ Pendiente | 0% |
| 13 | 2 | ⏳ Pendiente | 0% |
| **Total** | **28** | **0/28** | **0%** |
