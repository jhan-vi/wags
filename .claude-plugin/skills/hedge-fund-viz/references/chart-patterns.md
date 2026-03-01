# Chart Patterns

Detailed conventions for specific chart types in financial data visualization.

## Waterfall Charts

Used for attribution and decomposition (Brinson, factor PnL, risk contribution).

**Structure:**
- First bar: starting value (e.g., benchmark return or total PnL)
- Middle bars: each component's contribution (positive extends up, negative extends down)
- Last bar: ending value (e.g., portfolio return or remaining idiosyncratic PnL)
- Connector lines: thin gray lines between bars showing the running total

**Styling:**
- Positive bars: muted green
- Negative bars: muted red
- Total/summary bars: blue or dark gray, visually distinct from component bars
- Bar labels: show the value on or adjacent to each bar
- Bar width: consistent, with small gaps between bars
- X-axis labels: component names, not truncated

**Best practices:**
- Order middle bars by absolute magnitude (largest first) unless there's a natural sequence (like Brinson: allocation → selection → interaction)
- Include a zero reference line
- Label the total bar differently (heavier border or different shade)

## Treemaps

Used for composition with two dimensions (e.g., sector allocation where size = market value, color = return).

**Structure:**
- Size dimension: market value (use absolute value for short positions)
- Color dimension: return or PnL (red-gray-green diverging scale)
- Hierarchy: sector as first level, individual positions as second level
- Labels: ticker + metric inside cells (only when cells are large enough to read)

**Styling:**
- Heavier borders between hierarchy levels than within
- Color scale: red (negative) → neutral gray (zero) → green (positive)
- Minimum cell size for labels: if the cell is too small for the ticker, show only color
- Include a color legend showing the scale and range

**Best practices:**
- Always pair with a supporting table (top N positions by weight) for precise lookup
- Short positions should be visually distinguishable (consider a different border style or a "S" indicator)
- Sector labels should be prominent and always visible
- When the user has many small positions, consider grouping positions below a threshold into an "Other" cell per sector

## Heatmaps

Used for two dimensions of categorical data (factor exposure by date, return by sector × month).

**Structure:**
- Rows: one dimension (e.g., factors)
- Columns: other dimension (e.g., dates)
- Cell color: value intensity
- Cell values: show numeric values when <100 cells; color-only for larger matrices

**Styling:**
- Row and column labels always visible, never truncated
- Color scale: red-gray-green for directional metrics (PnL, return, exposure), sequential single-hue for magnitude (risk, volatility)
- Include a colorbar legend with numeric range
- Null/missing values: white or light gray, visually distinct from zero
- Group related rows (e.g., style factors together, sector factors together) with a subtle divider

**Best practices:**
- For time series heatmaps, most recent date on the right
- Highlight cells that exceed a threshold (e.g., factor exposure >|1.5σ|) with a border or bold value
- Consider annotations for significant changes (arrows or delta symbols)

## Scatter Plots

Used for relationships between two continuous variables (return vs risk, exposure vs PnL).

**Structure:**
- X-axis: one variable (typically the independent or explanatory variable)
- Y-axis: the other variable
- Each point: one observation (position, fund, sector)
- Labels: label outlier points with identifiers (ticker, fund name)

**Styling:**
- Point size: uniform unless encoding a third dimension (e.g., size = market value)
- Point color: single color for homogeneous data, categorical colors if grouping (e.g., by sector)
- Trend line: add when the user asks about correlation. Include R² if meaningful.
- Axis labels: include variable name and units

**Best practices:**
- Add reference lines for context: zero lines on both axes, 45-degree line for equality
- For risk/return scatter: x-axis = volatility, y-axis = return. Sharpe ratio as the slope of lines from origin.
- Label the top-right (high return, high risk) and bottom-left (low return, low risk) clusters
- If many overlapping points, consider reducing opacity

## Histograms

Used for distributions (return distribution, position size distribution).

**Structure:**
- X-axis: metric values (binned)
- Y-axis: frequency or count
- Bins: auto-calculated or specified by user

**Styling:**
- Bar color: blue or gray for neutral distribution
- Normal distribution overlay: dashed line in a contrasting color
- Vertical reference lines: mean (solid), ±1σ (dashed), ±2σ (dotted)

**Best practices:**
- Bin count: sqrt(n) as starting point, adjust for clarity
- For return distributions: center on zero, label mean and standard deviation
- For position size distributions: use absolute values, log scale if range is very wide

## Benchmark Comparison Styling

When plotting portfolio vs benchmark:

- **Portfolio line:** solid, primary color (blue)
- **Benchmark line:** dashed, gray or muted color
- **Active return:** shaded area between the two lines, or as a separate line below the main chart
- **Legend:** always include. Position top-right or above chart, never overlapping data
- **If cumulative return:** both lines start at 0% on the same date

## Line Chart Conventions

- For cumulative return charts: area fill under the line to emphasize magnitude
- For multi-line charts: limit to 5-6 lines maximum before the chart becomes unreadable
- Use a synchronized crosshair if comparing multiple series
- Toggle individual series via the legend
- Highlight significant events (earnings dates, rebalances) with vertical dashed lines if relevant
