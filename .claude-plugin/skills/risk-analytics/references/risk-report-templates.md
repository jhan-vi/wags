# Risk Report Templates

Structured templates for common risk reports. Each template specifies what data is needed, what calculations to run, and how to present the output.

## Daily Risk Summary

**Purpose:** Morning risk check — where is the portfolio positioned, what happened yesterday, and where are the concentrations?

**Data needed:**
- Current positions with market value, sector, factor exposures
- Fund NAV
- Yesterday's PnL by position
- Factor returns (yesterday)
- Risk model data (current exposures, covariance matrix)

**Sections:**

1. **KPI Row** — headline numbers in a single row
   - NAV: $XXM
   - Gross Exposure: XX.X%
   - Net Exposure: XX.X%
   - Yesterday's PnL: $X.XM (+X.XX%)
   - Number of positions: XX long, XX short

2. **Exposure Snapshot** — stacked bar chart
   - Long vs short exposure by sector
   - Sorted by gross sector exposure (largest sectors first)
   - Net exposure label on each sector bar

3. **Factor Exposure Changes** — heatmap
   - Rows: style factors (Momentum, Value, Size, Volatility, Quality, Growth, Liquidity)
   - Columns: last 5 trading days
   - Color: z-score magnitude (red = negative, green = positive, darker = larger)
   - Highlight any factor that changed >0.3 sigma in a single day

4. **Top Risk Contributors** — horizontal bar chart
   - Top 10 positions by absolute risk contribution
   - Labels: ticker, risk contribution in %, risk contribution in $
   - Color: green if position PnL is positive, red if negative

5. **Supporting Detail** — expandable tree table
   - Hierarchy: fund → sector → position
   - Columns: market value, daily PnL, exposure %, risk contribution %
   - Default sort: by risk contribution descending
   - Sector rows show subtotals

**Narrative flow:** Big picture → positioning → risk dynamics → concentration → detail.

## Factor Exposure Monitor

**Purpose:** Understand factor positioning and how it's changing over time.

**Data needed:**
- Portfolio factor exposures (current + last 20 trading days)
- Factor returns (last 20 trading days)
- Factor PnL by factor (last 20 trading days)
- Risk decomposition (systematic vs idiosyncratic)

**Sections:**

1. **Current Exposure Snapshot** — horizontal bar chart
   - One bar per factor, grouped by category (style, sector, country)
   - Sorted within groups by absolute magnitude
   - Z-score labels on each bar
   - Highlight exposures >|1.5| sigma

2. **Exposure Evolution** — heatmap
   - Rows: factors (grouped by category)
   - Columns: last 20 trading days
   - Color: z-score (red/green diverging from zero)
   - Identify trends: "Momentum exposure has been increasing for 10 consecutive days"

3. **Factor PnL Attribution** — waterfall chart
   - Starting bar: total PnL
   - One bar per factor showing that factor's PnL contribution
   - Idiosyncratic PnL as the residual bar
   - Color: green = positive contribution, red = negative
   - Order by absolute contribution (largest first)

4. **Risk Decomposition** — stacked bar
   - Systematic vs idiosyncratic as % of total risk
   - Compare to previous period if available
   - Within systematic: breakdown by factor category

5. **Factor Detail Table**
   - Columns: factor name, current exposure, 5-day change, 20-day change, period PnL contribution
   - Conditional formatting: exposure changes >|0.3| sigma highlighted
   - Sort by absolute PnL contribution

**Narrative flow:** Where am I exposed → how is that changing → what's it costing/earning → how much risk is factor-driven → exact numbers.

## Risk Contribution Report

**Purpose:** Identify which positions and sectors are contributing the most risk.

**Data needed:**
- Position-level risk contribution (from risk model)
- Position-level PnL
- Sector classifications
- NAV and total portfolio risk

**Sections:**

1. **Risk Budget Summary** — KPI row
   - Total portfolio risk (annualized)
   - Systematic risk % / Idiosyncratic risk %
   - Top 5 positions as % of total risk
   - Top 3 sectors as % of total risk

2. **Risk Contribution by Position** — horizontal bar chart
   - Top 15 positions by risk contribution
   - Dual label: risk contribution % and PnL contribution %
   - Color by efficiency: green if PnL/risk ratio > portfolio average, red if below

3. **Risk Contribution by Sector** — treemap
   - Size = absolute risk contribution
   - Color = sector PnL (green = positive, red = negative)
   - Labels: sector name, risk % of total

4. **Risk Efficiency Scatter** — scatter plot
   - X-axis: risk contribution (% of total)
   - Y-axis: PnL contribution (% of total)
   - Each point = one position (labeled with ticker)
   - Diagonal line = fair value (risk contribution = PnL contribution)
   - Points below the line are risk-inefficient

5. **Detail Table**
   - Columns: ticker, sector, MV, weight, risk contribution, PnL, PnL/risk ratio
   - Sort by risk contribution descending
   - Conditional formatting on PnL/risk ratio

**Narrative flow:** How much total risk → who's contributing → efficiency → detail.

## Stress Test Report

**Purpose:** Show how the portfolio would perform under specific scenarios.

**Sections:**

1. **Scenario Summary Table**
   - Rows: scenario names (historical dates, hypothetical events)
   - Columns: estimated PnL ($), estimated PnL (%), worst sector, worst position
   - Conditional formatting on PnL

2. **Factor Shock Detail** (per scenario)
   - Table of factor movements assumed in the scenario
   - Resulting portfolio PnL decomposed by factor

3. **Position-Level Impact** (per scenario)
   - Top 10 positions by estimated loss
   - Horizontal bar chart showing impact by position

Present scenarios from worst to best to emphasize downside risk.
