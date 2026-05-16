# Tasks: Dashboard Analytics

## Dominio: Implementation
## Skills Utilizadas: `sdd-tasks` (descomposición)

---

## Sprint 1: Setup y Estructura (Días 1-2)

### T1.1: Instalar dependencias
- [ ] `chart.js`, `react-chartjs-2`
- [ ] `date-fns`
- [ ] `@tanstack/react-table`
- [ ] `papaparse`, `file-saver`
- [ ] Tipos de TypeScript

### T1.2: Crear estructura de carpetas
- [ ] Crear `src/features/dashboard/`
- [ ] Crear subcarpetas: components, hooks, types, utils
- [ ] Agregar barrel exports (index.ts)

### T1.3: Definir tipos TypeScript
- [ ] `DashboardData` interface
- [ ] `KPIData` interface
- [ ] `DateRange` interface
- [ ] Tipos para API responses

---

## Sprint 2: Data Layer (Días 2-3)

### T2.1: Crear hooks de datos
- [ ] `useDashboardData` - TanStack Query hook
- [ ] `useDateRange` - URL state management
- [ ] `useDebounce` - para search

### T2.2: Implementar utilidades
- [ ] `formatters.ts` - currency, percentage, number
- [ ] `exportCSV.ts` - generación y descarga CSV
- [ ] `api.ts` - funciones de fetch

---

## Sprint 3: Componentes UI (Días 3-6)

### T3.1: DashboardHeader
- [ ] Componente contenedor
- [ ] Título dinámico
- [ ] Integración con DateRangePicker

### T3.2: DateRangePicker
- [ ] UI de presets (7/30/90 días)
- [ ] Calendario custom (date-fns)
- [ ] Estado en URL params
- [ ] Test: cambio de rango actualiza datos

### T3.3: KPICard
- [ ] Layout con valor, label, tendencia
- [ ] Sparkline mini-chart
- [ ] Colores condicionales (verde/rojo)
- [ ] Test: formateo correcto

### T3.4: KPICardsGrid
- [ ] Grid responsive (4 cols → 2 → 1)
- [ ] Mapeo de 4 KPIs
- [ ] Loading skeletons

---

## Sprint 4: Charts (Días 6-9)

### T4.1: Setup Chart.js
- [ ] Configuración base de charts
- [ ] Register de componentes necesarios
- [ ] Theme-aware colors (light/dark)

### T4.2: LineChart
- [ ] Datasets: revenue, users
- [ ] Opciones: tooltip, legend, scales
- [ ] Responsive behavior
- [ ] Test: hover muestra tooltip

### T4.3: BarChart
- [ ] Datasets: categorías
- [ ] Click handler (filtra tabla)
- [ ] Animaciones
- [ ] Test: click actualiza tabla

### T4.4: ChartsSection
- [ ] Layout de charts lado a lado → stacked mobile
- [ ] Loading states
- [ ] Error boundaries

---

## Sprint 5: DataTable (Días 9-12)

### T5.1: Setup TanStack Table
- [ ] Configuración básica
- [ ] Column definitions
- [ ] Type-safe setup

### T5.2: Paginación
- [ ] Componente Pagination
- [ ] Select: 25/50/100 per page
- [ ] Estado en URL params

### T5.3: Sorting
- [ ] Headers clickables
- [ ] Indicadores visuales (↑↓)
- [ ] Multi-sort opcional

### T5.4: Filtering
- [ ] Search input con debounce
- [ ] Global filter (todas las columnas)
- [ ] Clear filters button

### T5.5: TableToolbar
- [ ] Integrar search
- [ ] Botón Export CSV
- [ ] Filtros adicionales (si aplica)

---

## Sprint 6: Exportación (Día 12)

### T6.1: Export CSV
- [ ] Generar CSV desde datos filtrados
- [ ] Manejo de grandes datasets (progress)
- [ ] Download con file-saver
- [ ] Test: export con filtros aplicados

---

## Sprint 7: Dark Mode (Día 13)

### T7.1: Integrar ThemeToggle
- [ ] Reusar componente existente
- [ ] Adaptar charts a tema oscuro
- [ ] Colores accesibles en ambos temas

---

## Sprint 8: Responsive (Día 14)

### T8.1: Mobile Layout
- [ ] Breakpoints: 768px, 480px
- [ ] Grid responsivo de KPIs
- [ ] Charts scrollable horizontal
- [ ] Tabla horizontal scroll

---

## Sprint 9: Testing (Días 14-15)

### T9.1: Tests Unitarios
- [ ] Hooks: useDashboardData, useDateRange
- [ ] Utils: formatters, exportCSV
- [ ] Componentes: KPICard, DateRangePicker

### T9.2: Tests de Integración
- [ ] Dashboard flujo completo
- [ ] Cambio de fechas actualiza todo
- [ ] Export CSV funciona

### T9.3: Tests E2E (opcional)
- [ ] Navegación básica
- [ ] Interacciones críticas

---

## Progreso

| Sprint | Tareas | Estado | % |
|--------|--------|--------|---|
| 1 | 3 | ⏳ Pendiente | 0% |
| 2 | 2 | ⏳ Pendiente | 0% |
| 3 | 4 | ⏳ Pendiente | 0% |
| 4 | 4 | ⏳ Pendiente | 0% |
| 5 | 5 | ⏳ Pendiente | 0% |
| 6 | 1 | ⏳ Pendiente | 0% |
| 7 | 1 | ⏳ Pendiente | 0% |
| 8 | 1 | ⏳ Pendiente | 0% |
| 9 | 3 | ⏳ Pendiente | 0% |
| **Total** | **24** | **0/24** | **0%** |

---

## Notas de Implementation
- ✅ Spec recibida y revisada
- ✅ Dependencias identificadas
- ➡️ **Próximo:** sdd-apply (escritura de código)
