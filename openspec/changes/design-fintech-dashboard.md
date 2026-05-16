# Technical Design: Fintech Dashboard

## Architecture
- **Methodology**: Semantic Design Development (SDD).
- **Frontend**: HTML5, Tailwind CSS.
- **Generation**: Stitch MCP.

## Components
### 1. BalanceCard (Primary Action)
- **Rationale**: Minimalist card with a large numerical value.
- **Style**: Emerald color for positive growth, Azul Abismo for title.
- **Constraints**: 12px border-radius, `shadow-sm`.

### 2. SpendingChart (Analysis)
- **Rationale**: Horizontal/Vertical Bar chart for spending by category.
- **Style**: Grey Gris Niebla background for the container, varied functional colors for categories.
- **Constraints**: Clear legend and high contrast text.

### 3. TransactionList (Activity)
- **Rationale**: Scrollable list of recent transactions.
- **Style**: Each item uses a functional status color (Emerald for income, Carmesí for expense).
- **Constraints**: Clean typography, consistent spacing.

## Workflow Integration
- Use the `/stitch generate` command to create the screens.
- Apply the rules from `DESIGN.md` in the generation prompt to ensure total visual consistency.
