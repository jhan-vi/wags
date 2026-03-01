# Consolidation Patterns

Patterns for combining multiple equity research models into unified reports, comparison tables, and portfolio-level analytics.

## Why Consolidation Matters

A research analyst covering 15-20 names maintains a model for each. Consolidation creates portfolio-level views from security-level models: comparison tables, event timelines, relative valuation screens. Without consolidation, each model is an island.

## Normalization Challenges

### Time Period Alignment

Models often use different fiscal year ends and forecast horizons:
- Company A: fiscal year ends December, model goes to FY2028
- Company B: fiscal year ends March, model goes to FY2027
- Company C: fiscal year ends June, model goes to FY2026

**Normalization approach:**
1. Convert all models to calendar year estimates (CY2024, CY2025, etc.)
2. For non-December fiscal years, use quarterly data to construct calendar-year estimates
3. If quarterly data isn't available, use the fiscal year that contains the majority of the calendar year
4. Always label whether estimates are fiscal or calendar year in the output

### Quarterly vs Annual Granularity

Some models forecast quarterly (1-2 years), others annual only:
- If quarterly available: aggregate to annual for the comparison
- If only annual available: use annual directly
- Never interpolate annual to fake quarterly estimates

### Metric Definition Alignment

The same metric name can mean different things across models:
- "EBITDA" — does it include stock-based compensation? Some models adjust, others don't.
- "Revenue" — gross or net? SaaS models sometimes show ARR as revenue.
- "Free Cash Flow" — operating cash flow minus capex? Or after all investing activities?

**Normalization approach:**
1. Document the definition used in each model
2. Standardize to the most common definition
3. Flag where a model's definition differs from the standard
4. Include footnotes in the output

## Consolidation Operations

### Comparison Table

The most common consolidation output. Securities as rows, metrics as columns.

**Standard comparison table structure:**

| Ticker | Price | Mkt Cap | Rev Growth | EBITDA Margin | EPS (NTM) | P/E (NTM) | EV/EBITDA | Price Target | Upside |
|--------|-------|---------|------------|---------------|-----------|-----------|-----------|-------------|--------|

**Building the table:**
1. Extract the required metric from each model's output
2. Normalize to the same time horizon (NTM, CY+1)
3. Calculate current valuation multiples from market data + model estimates
4. Compute upside/downside from model price target vs current price
5. Sort by the user's preferred metric (upside, valuation, growth)

**Conditional formatting:**
- Upside: green if positive, red if negative
- Valuation: shade to indicate cheap vs expensive relative to the group median
- Growth: darker green for higher growth

### Cross-Model Event Timeline

Visualize upcoming events/triggers across all covered securities on a shared timeline.

**Building the timeline:**
1. Extract key events from each model (earnings dates, product launches, regulatory decisions, contract renewals)
2. Map to a common timeline (calendar dates)
3. Annotate each event with: security, event type, expected impact (positive/negative/uncertain), conviction level
4. Group by time period (this week, this month, this quarter)

**Presentation:** Horizontal timeline with events plotted as markers. Color by impact direction (green = positive catalyst, red = negative, gray = uncertain). Size or opacity by conviction level.

### Portfolio-Level Aggregate Metrics

When the covered names are also portfolio positions, aggregate model estimates to portfolio level:

**Weighted metrics:**
```
Portfolio_weighted_metric = SUM(position_weight × security_metric)
```

Example: portfolio-weighted NTM revenue growth, portfolio-weighted NTM P/E.

**Distribution analysis:** Histogram of price target upside/downside across covered names. Identify the tails — which positions have the most upside? Which are near fair value?

### Sector Comparison

Group securities by sector and compare within-sector metrics:

1. Calculate sector medians for each metric
2. Rank each security within its sector
3. Identify relative outliers (cheapest, fastest growing, highest margin within sector)
4. Cross-sector comparison: which sectors have the most upside? Cheapest valuation?

## Report Templates for Consolidation

### Research Summary (weekly/biweekly)

1. **Changes This Period** — securities where the model was updated, what changed, impact on price target
2. **Comparison Table** — full table of covered names with key metrics
3. **Event Calendar** — upcoming events in the next 2-4 weeks
4. **Top Picks** — highest conviction names with one-sentence thesis and key metric

### Pre-Earnings Prep

For each security reporting this period:
1. Model estimates vs consensus (revenue, EPS, key metrics)
2. Key items to watch (management guidance changes, metric thresholds)
3. Scenario matrix: beat/miss combinations and estimated price impact
4. Historical earnings reaction (past 4 quarters: beat/miss and stock reaction)

### New Idea Screen

When evaluating a new name to add to coverage:
1. How does it compare to existing coverage on valuation, growth, and margin?
2. What sector does it fall into and how does it rank within that sector?
3. What are the key events/triggers in the next 6 months?
4. What would the position add to the portfolio's aggregate metrics?

## Best Practices

- Always confirm the metric definitions with the user before consolidating
- Recalculate derived metrics (multiples, growth rates) from raw numbers rather than pulling pre-calculated values — this ensures consistency
- Include a "data as of" date stamp on every consolidated output
- When models have different update dates, flag stale models: "Model last updated X days ago"
- Keep the original model files linked/referenced so the user can drill into any number
