# Table Patterns

Financial table conventions for data grids, position detail, and supporting tables.

## Alignment

- **Text columns** (ticker, name, sector): left-aligned
- **Numeric columns** (PnL, return, market value): right-aligned
- **Header row:** match alignment of the column content
- **Column widths:** size to content, with reasonable minimums to avoid cramping

## Conditional Formatting

Use text color, not background fills, for financial data:
- **Positive values** (returns, PnL): green text
- **Negative values**: red text
- **Neutral/zero**: default color (black or dark gray)

Exception: for binary status indicators (hit rate >50% vs <50%), a subtle background tint is acceptable.

Avoid:
- Full cell background fills (they reduce readability)
- Multiple competing color dimensions in one table
- Color coding that requires a legend to interpret

## Sorting

Default sort: by the most relevant metric, descending. Specific conventions:
- Position tables: sort by absolute market value or PnL descending
- Batting stats: sort by total trades or hit rate
- Factor tables: sort by absolute exposure or absolute PnL contribution
- Comparison tables: sort by upside/downside or the metric the user is most interested in

Always make the sort column visually indicated (subtle arrow or bold header).

## Totals and Subtotals

- **Total row:** at the bottom, visually distinct (bold, heavier top border)
- Include totals only for additive metrics (PnL, market value, risk contribution)
- Leave total cells blank for non-additive metrics (return %, hit rate, ratios, multiples)
- Subtotal rows for group boundaries (sector subtotals in a sector-grouped table)

## Column Headers

- Include units in parentheses: "PnL ($M)", "Return (%)", "Exposure (% NAV)"
- Keep headers concise: use abbreviations with a glossary reference if needed
- Multi-line headers are acceptable for compound metrics: "Risk\nContrib (%)"

## Number Formatting in Tables

Follow the same formatting rules as chart labels:
- Returns: +1.25%
- PnL: $1.2M or ($450K) for negative (parentheses convention)
- Exposure: 45.2%
- Ratios: 1.45x
- Z-scores: +1.23σ

Always include sign for directional metrics. Use consistent decimal precision within a column.

## Tree Tables (Hierarchical)

For fund → sector → position drill-down:

**Structure:**
- Expandable/collapsible rows with indentation indicating level
- Same columns at each level for natural comparison
- Summary level visible by default, detail on expand
- Indent amount: 16-24px per level

**Row styling by level:**
- Level 0 (fund): bold, possibly with background tint
- Level 1 (sector): semi-bold, standard background
- Level 2 (position): normal weight, slightly indented

**Subtotal behavior:**
- Sector rows show sum of position values for additive metrics
- Fund row shows sum of sector values
- Non-additive metrics at summary level: calculate from underlying data, not from sub-rows (e.g., sector return is calculated from sector-level PnL and market value, not averaged from position returns)

## Interaction Patterns

When the rendering supports interactivity:
- Hover: tooltip with the full formatted value and any context (e.g., position name, sector)
- Click: select row for highlighting or filtering linked visualizations
- Sort: click column header to re-sort
- Filter: provide column-level filters for text dimensions (sector, strategy)
- Copy: enable cell/row/column selection for clipboard operations

## Common Table Templates

### Position Detail Table
Columns: Ticker | Name | Sector | MV ($M) | Weight (%) | DTD PnL ($K) | MTD PnL ($K) | MTD Return (%) | Risk Contrib (%)

### Batting Stats Table
Columns: Period | Total Trades | Wins | Losses | Hit Rate (%) | Avg Win ($K) | Avg Loss ($K) | Win/Loss Ratio | Slugging

### Factor Exposure Table
Columns: Factor | Category | Current Exposure | 5-Day Change | 20-Day Change | Period PnL ($K)

### Model Comparison Table
Columns: Ticker | Price | Mkt Cap ($B) | Rev Growth (%) | Margin (%) | EPS (NTM) | P/E | EV/EBITDA | Price Target | Upside (%)
