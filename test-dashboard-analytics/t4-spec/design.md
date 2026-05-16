# Diseño Técnico: Dashboard Analytics

## Dominio: Design & Spec
## Skills Utilizadas: `sdd-design` + `sdd-spec`

---

## Arquitectura de Componentes

```
DashboardAnalytics (container)
├── DashboardHeader
│   ├── TitleSection
│   └── DateRangePicker (custom)
├── KPICardsGrid
│   ├── KPICard (×4)
│   │   ├── MetricValue
│   │   ├── TrendIndicator (↑↓)
│   │   └── SparklineChart (mini)
├── ChartsSection
│   ├── LineChartContainer
│   │   ├── ChartHeader (título + tooltip)
│   │   └── RevenueChart (Chart.js)
│   └── BarChartContainer
│       ├── ChartHeader
│       └── CategoryChart (Chart.js)
├── DataTableSection
│   ├── TableToolbar (search + filters + export)
│   ├── DataTable (TanStack Table)
│   │   ├── TableHeader (sortable)
│   │   ├── TableBody
│   │   └── TableFooter (pagination)
│   └── ExportModal (CSV options)
└── ThemeToggle (shared)
```

---

## Decisiones de Diseño (Design.md)

### Estructura de Datos

```typescript
// Types
interface DashboardData {
  kpis: KPIData[];
  timeSeries: TimeSeriesData[];
  categories: CategoryData[];
  tableData: TableRow[];
}

interface KPIData {
  id: string;
  label: string;
  value: number;
  previousValue: number;
  format: 'currency' | 'percentage' | 'number';
  trend: 'up' | 'down' | 'neutral';
}

interface TimeSeriesData {
  date: string;
  revenue: number;
  users: number;
}

interface DateRange {
  start: Date;
  end: Date;
  preset?: '7d' | '30d' | '90d' | 'custom';
}
```

### API Contract

```typescript
// GET /api/analytics/dashboard
interface DashboardResponse {
  kpis: KPIData[];
  chartData: {
    timeSeries: TimeSeriesData[];
    categories: CategoryData[];
  };
  tableData: PaginatedResponse<TableRow>;
}

// Query params
interface DashboardQuery {
  startDate: string; // ISO 8601
  endDate: string;
  page?: number;
  limit?: number;
}
```

### Estado Local vs Global

| Estado | Ubicación | Justificación |
|--------|-----------|---------------|
| `dateRange` | URL params | Shareable, bookmarkable |
| `tablePage` | URL params | Shareable |
| `tableFilters` | Local state | Temporal, no necesita URL |
| `chartData` | TanStack Query | Caché, invalidación |
| `theme` | Context | App-wide |

### Performance Strategy

1. **Code Splitting**
   - Charts lazy loaded (heavy dependency)
   - Table virtualized para >100 rows

2. **Data Fetching**
   - TanStack Query con staleTime: 5min
   - Prefetch on hover de filtros comunes

3. **Render Optimization**
   - memo() en KPI cards (estáticos)
   - useMemo() para transformaciones de datos
   - useCallback() para handlers de tabla

---

## Especificación Técnica (Spec.md)

### Requisitos Funcionales

#### RQ-001: DateRangePicker
**Dado** que el usuario está en el dashboard  
**Cuando** abre el selector de fechas  
**Entonces** ve opciones: 7 días, 30 días, 90 días, Custom

**Dado** que selecciona "Custom"  
**Cuando** elige fechas en calendario  
**Entonces** el dashboard actualiza con ese rango

#### RQ-002: KPI Cards
**Dado** que hay datos para el período seleccionado  
**Cuando** carga el dashboard  
**Entonces** ve 4 cards con: valor actual, tendencia (↑↓%), sparkline

**Dado** que el KPI es "Ingresos"  
**Entonces** el formato es moneda ($100,000)

**Dado** que el KPI es "Tasa de conversión"  
**Entonces** el formato es porcentaje (25.5%)

#### RQ-003: LineChart
**Dado** que hay datos de serie temporal  
**Cuando** carga el chart  
**Entonces** ve línea de ingresos vs usuarios en tiempo

**Dado** que hace hover en un punto  
**Entonces** ve tooltip con valores exactos y fecha

**Dado** que el viewport es < 768px  
**Entonces** el chart se hace scrollable horizontal

#### RQ-004: BarChart
**Dado** que hay datos por categoría  
**Cuando** carga el chart  
**Entonces** ve barras comparando categorías

**Dado** que hace click en una barra  
**Entonces** la tabla filtra por esa categoría

#### RQ-005: DataTable
**Dado** que hay >25 rows  
**Cuando** carga la tabla  
**Entonces** ve paginación (25/50/100 per page)

**Dado** que hace click en header  
**Entonces** ordena por esa columna (asc/desc)

**Dado** que escribe en search  
**Cuando** hay ≥3 caracteres  
**Entonces** filtra client-side con debounce 300ms

#### RQ-006: Export CSV
**Dado** que hay datos en la tabla  
**Cuando** hace click en "Exportar"  
**Entonces** descarga CSV con datos filtrados

**Dado** que la tabla tiene 500+ rows  
**Cuando** exporta  
**Entonces** muestra progress indicator

#### RQ-007: Dark Mode
**Dado** que el usuario tiene preferencia dark  
**Cuando** carga el dashboard  
**Entonces** aplica tema oscuro automáticamente

**Dado** que hace click en toggle  
**Entonces** alterna tema (persiste en localStorage)

#### RQ-008: Responsive
**Dado** que viewport es < 768px  
**Entonces** KPI cards son 2×2 grid

**Dado** que viewport es < 480px  
**Entonces** KPI cards son stack vertical

---

### Requisitos No Funcionales

#### RNF-001: Performance
- Time to First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- INP (Interaction to Next Paint): < 200ms

#### RNF-002: Accesibilidad
- WCAG 2.2 AA compliance
- Charts con fallback de tabla
- Keyboard navigation completa
- Screen reader announcements para cambios de datos

#### RNF-003: Escalabilidad
- Soportar hasta 10,000 eventos/día sin degradación
- Tabla virtualizada para >500 rows

---

### Escenarios de Prueba (Test Cases)

| ID | Escenario | Input | Esperado |
|----|-----------|-------|----------|
| E-001 | Carga inicial | /dashboard | Muestra últimos 30 días |
| E-002 | Cambio de rango | Click "7 días" | Datos actualizan, URL cambia |
| E-003 | Fecha custom | Seleccionar 01/01 - 01/31 | Datos filtrados, preset "custom" |
| E-004 | KPI positivo | Revenue +20% | Icono ↑ verde, +20% |
| E-005 | KPI negativo | Churn +5% | Icono ↓ rojo, +5% |
| E-006 | Chart hover | Mouse over punto | Tooltip visible |
| E-007 | Table sort | Click header "Revenue" | Ordena desc, arrow ↓ |
| E-008 | Table search | Escribir "premium" | Filtra rows con "premium" |
| E-009 | Export CSV | Click "Export" | Descarga archivo CSV |
| E-010 | Dark mode | Click toggle | Tema cambia, persiste |
| E-011 | Mobile view | Resize a 375px | Layout responsive |
| E-012 | Error API | 500 server error | Muestra error boundary |

---

## Dependencias

### Instalación
```bash
npm install chart.js react-chartjs-2 date-fns @tanstack/react-table papaparse file-saver
npm install -D @types/papaparse @types/file-saver
```

### Archivos a Crear
```
src/
├── features/
│   └── dashboard/
│       ├── components/
│       │   ├── DashboardHeader.tsx
│       │   ├── DateRangePicker.tsx
│       │   ├── KPICard.tsx
│       │   ├── KPICardsGrid.tsx
│       │   ├── ChartsSection.tsx
│       │   ├── DataTableSection.tsx
│       │   └── ExportButton.tsx
│       ├── hooks/
│       │   ├── useDashboardData.ts
│       │   └── useDateRange.ts
│       ├── types/
│       │   └── dashboard.ts
│       ├── utils/
│       │   ├── formatters.ts
│       │   └── exportCSV.ts
│       └── DashboardAnalytics.tsx
```

---

## Handoff a Implementation
- ✅ Exploración completada
- ✅ Diseño técnico definido
- ✅ Especificación funcional escrita
- ➡️ **Siguiente:** Descomposición en tasks (sdd-tasks)
