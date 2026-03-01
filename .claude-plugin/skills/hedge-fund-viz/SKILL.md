---
name: hedge-fund-viz
description: >
  Provides domain expertise for financial data visualization — mapping financial
  questions to the right chart types, applying hedge fund presentation conventions,
  and composing multi-chart reports. This skill should be used when the user
  mentions "visualization", "chart", "graph", "heatmap", "treemap",
  "report layout", "dashboard", "performance chart", "exposure chart",
  "risk chart", "waterfall chart", "attribution chart", "time series chart",
  "table", or "data grid".
version: 0.1.0
---

# Hedge Fund Visualization

Domain intelligence for financial data visualization. Focuses on WHAT to visualize and WHEN — the mapping from financial questions to chart types, conventions for presenting financial data, and composition of multi-chart reports. Does not hardcode rendering implementation — Claude's artifact capabilities keep improving, and this skill automatically benefits from those improvements.

## Chart Selection Decision Tree

Map data shape to chart type. This overrides Claude's default tendency to produce tables for everything.

### Data Shape → Chart Type

**Single metric over time** (PnL, NAV, cumulative return):
→ **Line chart**. One series per fund/strategy. Benchmark as dashed line. Area fill for cumulative metrics.

**Multiple metrics over time sharing an axis** (fund vs benchmark, long vs short exposure):
→ **Multi-line chart** with synchronized crosshair and legend toggle.

**Composition at a point in time** (sector allocation, exposure breakdown):
→ **Stacked bar** when <8 categories. **Treemap** when many categories and a second dimension exists (size = market value, color = return).

**Decomposition/attribution** (Brinson effects, factor PnL, risk contribution):
→ **Waterfall chart**. Each bar = one component's contribution. Positive up, negative down, total at end.

**Comparison across categories** (sector returns, top/bottom contributors):
→ **Horizontal bar chart** sorted by value. Horizontal, not vertical — easier to read with text labels.

**Two dimensions of categorical data** (factor exposure by sector, return by month × strategy):
→ **Heatmap**. Rows = one dimension, columns = other, color intensity = value.

**Distribution** (return distribution, position size distribution):
→ **Histogram** with appropriate bins. Overlay normal curve when comparing to theoretical.

**Relationship between two continuous variables** (return vs risk, exposure vs PnL):
→ **Scatter plot**. Each point = one position or fund. Label outliers. Add trend line for correlation.

**Precise lookup of individual records** (position details, trade blotter):
→ **Table**. This is where tables are the right answer.

**Hierarchical drill-down** (portfolio → sector → position):
→ **Tree table** (expandable rows). Summary visible, detail on expand.

### Financial-Question Overrides

These override the generic data-shape rules:

| Question | Visualization | Why |
|----------|--------------|-----|
| "How did the portfolio perform?" | Line chart (cumulative return over time) | Performance is temporal |
| "What drove performance?" | Waterfall (Brinson or factor PnL) | Attribution is decomposition |
| "Where is the portfolio positioned?" | Treemap (size = MV, color = return) | Composition with two dimensions |
| "What's my factor exposure?" | Horizontal bar (per factor, sorted) | Comparison across categories |
| "How has factor exposure changed?" | Heatmap (factors × dates) | Two dimensions over time |
| "What's my risk breakdown?" | Stacked bar or waterfall | Decomposition |
| "Best/worst positions?" | Horizontal bar sorted by PnL/return | Ranked comparison |
| "Show me batting stats" | Table with conditional formatting | Precise lookup |
| "Portfolio performance review" | Multi-chart report | Composite → composite |

### When to Combine Chart + Table

If the user is likely to ask "which position is that?" after seeing a chart, pair the chart with a supporting table. Examples:
- Treemap of sector allocation → pair with top 10 positions by weight
- Waterfall of factor attribution → pair with individual factor contribution table

## Color Semantics

Professional financial color conventions:

- **Positive returns/PnL** → muted professional green
- **Negative returns/PnL** → muted red
- **Neutral/total/benchmark** → blue or gray
- **Continuous scales** (heatmaps, treemaps) → red → neutral gray → green, with gray at zero
- **Non-directional metrics** (volatility, magnitude) → sequential single-hue (light to dark blue)
- Never use rainbow for financial data

## Number Formatting

| Metric Type | Format | Example |
|-------------|--------|---------|
| Returns | %, 2 decimals, include sign | +1.25% |
| PnL (small) | $ with commas | $45,230 |
| PnL (large) | $ with K/M/B suffix | $1.2M |
| Exposure | % of NAV, 1 decimal | 45.2% |
| Factor z-scores | float, 2 decimals with sign | +1.23 |
| Ratios | float, 2 decimals | 1.45 |
| Hit rate | %, 1 decimal | 52.3% |
| Basis points | integer with "bps" | +125 bps |
| NAV/Market Value | $ with M/B | $450.2M |
| Counts | integer with commas | 1,234 |

Always include sign (+/-) for directional metrics.

## Axis Conventions

- **Time axis:** trading days only (no weekend gaps). Labels: "Jan 15" intra-month, "Jan '24" multi-month, "Q1 '24" multi-quarter.
- **Return y-axis:** percentage with zero line emphasized.
- **PnL y-axis:** dollar with K/M suffix and zero line.
- **Z-score y-axis:** numeric with zero line emphasized, ±1σ gridlines.
- **Bar charts:** always sort descending by value, not alphabetical.
- **Axis titles:** include units — "Return (%)", "PnL ($M)".

## Composition Principles

For multi-chart reports:
- Start with the highest-level summary, work down to detail
- Headline visible within 2 seconds of seeing the report
- No visualization without context — chart title + one sentence interpretation minimum
- Pair charts with supporting tables when exact values matter
- Consistent color semantics throughout the entire report
- Limit to 4-6 visualizations per report
- KPI numbers always include context: value AND change ("NAV: $450M, +1.2% MTD")

## References

Load on demand for detailed content:

- `references/chart-patterns.md` — Detailed conventions for waterfall, treemap, heatmap, scatter, histogram, and benchmark styling.
- `references/table-patterns.md` — Financial table conventions: alignment, conditional formatting, sorting, totals, and column headers.
- `references/report-layouts.md` — Five complete report composition templates with section sequencing and narrative flow.
