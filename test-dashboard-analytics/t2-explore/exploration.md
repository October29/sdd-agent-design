# Exploración: Dashboard Analytics

## Dominio: Design & Spec
## Skill Utilizada: `sdd-explore`

---

## Investigación de Mercado

### Competidores Analizados
| Herramienta | Fortalezas | Debilidades | Pricing |
|-------------|------------|-------------|---------|
| **Mixpanel** | Eventos en tiempo real, funnels | Costoso, curva de aprendizaje | $179/mes |
| **Amplitude** | Análisis de cohortes poderoso | Complejidad, setup técnico | Freemium |
| **Google Analytics 4** | Gratis, integración amplia | Interfaz confusa, poco flexible | Gratis |
| **Tableau** | Visualizaciones avanzadas | Enterprise, overkill | $70/usuario/mes |
| **Metabase** | Open source, SQL nativo | Requiere setup técnico | Freemium |

### Insights
- Necesitamos **simplicidad** de GA + **poder** de Mixpanel
- **Dark mode** es estándar en herramientas modernas (Notion, Linear)
- **Exportación CSV** es must-have para ejecutivos

---

## Análisis Técnico del Codebase

### Stack Actual
```
Frontend: React 18 + TypeScript + Vite
Estilos: Tailwind CSS (configurado)
Estado: Zustand (stores existentes)
API: REST con Axios
Autenticación: JWT implementado
```

### Bibliotecas de Charts Evaluadas

| Librería | Tamaño | Performance | Customización | Decisión |
|----------|--------|-------------|---------------|----------|
| **Recharts** | 450KB | Media | Alta | ❌ Pesada |
| **Chart.js** | 180KB | Alta | Media | ✅ **Seleccionada** |
| **D3.js** | 300KB | Muy alta | Infinita | ❌ Overkill |
| **Victory** | 320KB | Media | Alta | ❌ React-only |

**Decisión:** Chart.js + react-chartjs-2

### Consideraciones de Datos

**Volumen estimado:**
- Eventos: ~10,000/día
- Usuarios: ~5,000 MAU
- Histórico: 2 años

**Estrategia de fetching:**
- Inicial: Datos últimos 30 días
- Lazy loading: Datos históricos bajo demanda
- Caché: TanStack Query (React Query)

---

## Arquitectura de Datos Propuesta

```
Dashboard Container
├── Header
│   ├── Título dinámico
│   ├── DateRangePicker (últimos 7/30/90 días/custom)
│   └── ExportButton (CSV)
├── KPI Cards Grid (4 métricas)
│   ├── Revenue Card
│   ├── Users Card
│   ├── Conversion Card
│   └── Churn Card
├── Charts Section
│   ├── LineChart (tendencia temporal)
│   └── BarChart (comparación por categoría)
└── DataTable
    ├── Paginación (25/50/100 rows)
    ├── Sorting por columnas
    ├── Filtering búsqueda
    └── Row selection (para export)
```

---

## Riesgos Identificados

### 🔴 Alto
1. **Performance con grandes datasets** - Mitigación: paginación server-side
2. **Tiempo real** - WebSockets vs polling cada 60s

### 🟡 Medio
3. **Responsive de charts** - Chart.js es responsive nativo
4. **Exportación CSV** - Librería papaparse ya usada en otro módulo

### 🟢 Bajo
5. **Dark mode** - Tailwind dark: classes existentes
6. **Accesibilidad de charts** - Fallback de tabla para screen readers

---

## Decisiones Técnicas Preliminares

| Aspecto | Decisión | Justificación |
|---------|----------|---------------|
| Charts | Chart.js | Balance peso/features |
| Estado local | useState | No necesita global |
| Fetching | TanStack Query | Caché, reintentos, loading states |
| Export | papaparse + file-saver | Stack existente |
| Fechas | date-fns | Más ligero que moment |
| Testing | Vitest + React Testing Library | Stack actual |

---

## Hallazgos de Accesibilidad

- Charts deben tener `role="img"` y `aria-label` descriptivo
- Tabla necesita `scope` en headers
- Color no debe ser único indicador (tendencias ↑↓ con íconos)
- Contraste 4.5:1 mínimo en ambos temas

---

## Documentos Relacionados
- Continúa en: `design.md` (arquitectura detallada)
- Luego: `spec.md` (requisitos funcionales)
