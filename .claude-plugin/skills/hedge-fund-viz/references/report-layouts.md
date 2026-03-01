# Report Layouts

Five complete report composition templates for multi-visualization financial reports. Each template specifies sections, visualization types, sequencing, and narrative flow.

## 1. Daily Risk Summary

**Purpose:** Morning risk check.
**Narrative flow:** Big picture → positioning → risk dynamics → concentration → detail.

| Section | Visualization | Content |
|---------|--------------|---------|
| KPI Row | Metric cards | NAV, gross exposure, net exposure, yesterday's PnL |
| Exposure Snapshot | Stacked bar | Long vs short by sector, sorted by gross |
| Factor Changes | Heatmap | Factor exposures (rows) × last 5 days (cols), color = z-score |
| Top Risk Contributors | Horizontal bar | 10 positions by risk contribution, sorted |
| Supporting Detail | Tree table | Fund → sector → position with MV, PnL, exposure %, risk % |

## 2. Portfolio Performance Review (Weekly/Monthly)

**Purpose:** What happened and why.
**Narrative flow:** What happened → why → where → who → how consistently → in context.

| Section | Visualization | Content |
|---------|--------------|---------|
| Performance Chart | Line chart | Cumulative return with benchmark overlay (dashed), active return as gap |
| Attribution Waterfall | Waterfall | Brinson: allocation, selection, interaction effects |
| Sector Contribution | Horizontal bar | PnL by sector, sorted |
| Top/Bottom Contributors | Dual horizontal bar | Top 5 (green) and bottom 5 (red) with position names and PnL |
| Batting Statistics | Table | Trades, wins, losses, hit rate, win/loss, slugging. Conditional formatting. |
| Risk-Adjusted Metrics | KPI row | Sharpe, Sortino, max drawdown, volatility |

## 3. Factor Exposure Monitor

**Purpose:** Understand factor positioning and trends.
**Narrative flow:** Where am I exposed → how is that changing → what's it costing/earning → how much is factor-driven → exact numbers.

| Section | Visualization | Content |
|---------|--------------|---------|
| Current Snapshot | Horizontal bar | Factor z-scores, grouped by category, sorted by magnitude |
| Exposure Evolution | Heatmap | Factors (rows) × last 20 days (cols), diverging color |
| Factor PnL | Waterfall | Period PnL decomposed into factor contributions |
| Risk Decomposition | Stacked bar | Systematic vs idiosyncratic as % of total |
| Factor Detail | Table | Factor, current exposure, 5d change, 20d change, PnL contribution |

## 4. Sector Attribution Report

**Purpose:** Deep dive into one sector's performance.
**Narrative flow:** Summary → what drove it → relative performance → detail.

| Section | Visualization | Content |
|---------|--------------|---------|
| Sector KPIs | Metric cards | MV, portfolio weight, benchmark weight, active weight, sector PnL |
| Position Contribution | Horizontal bar | PnL by position within sector, sorted |
| Sector vs Benchmark | Line chart | Cumulative return: portfolio sector sleeve vs benchmark sector |
| Position Detail | Table | Ticker, name, MV, weight, daily PnL, period PnL, return. Sortable. |

## 5. Research Model Comparison

**Purpose:** Compare research models across covered securities.
**Narrative flow:** Summary comparison → upcoming events → projected financials.

| Section | Visualization | Content |
|---------|--------------|---------|
| Summary Table | Table | Securities as rows, key metrics as columns. Conditional formatting on upside. |
| Events Timeline | Horizontal timeline | Upcoming events per security, conviction level by color intensity |
| Financial Comparison | Grouped bar or small multiples | Revenue/earnings by security with consensus overlay |

## Composition Principles (Apply to All Templates)

1. **Headline in 2 seconds:** The most important insight must be visible immediately. KPI rows and summary metrics go first.

2. **No visualization without context:** Every chart needs:
   - A descriptive title (not "Chart 1")
   - At least one sentence of interpretation ("Factor Momentum exposure increased 0.8σ this week, the largest move in 3 months")

3. **Pair charts with tables when exact values matter:** Charts show patterns and trends; tables provide precise numbers. Use both when the user needs both.

4. **Consistent color semantics:** Throughout the entire report:
   - Green = positive return/PnL
   - Red = negative return/PnL
   - Blue = neutral, total, or reference
   - Gray = benchmark, previous period, or inactive

5. **Limit to 4-6 visualizations per report.** More than 6 and the report loses focus. If more detail is needed, split into separate reports or use drill-down interactions.

6. **KPI numbers include context:** Not just "NAV: $450M" but "NAV: $450M, +1.2% MTD". Value alone is meaningless without direction and period.

7. **Progressive detail:** Start at the highest level (portfolio → fund), then work down (→ sector → position). Each level answers a more specific question.

8. **Avoid visual noise:** No decorative elements, no 3D effects, no excessive gridlines. The data is the visual. Minimal, professional, high-signal.
