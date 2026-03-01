# Common Model Structures

Reference library of model structures across sectors and strategies. For each context, documents the typical blocks present, key metrics tracked, and how the revenue build connects through to valuation.

## By Sector

### SaaS / Software

**Typical blocks:** Revenue Build (ARR-based), P&L, Cash Flow, Valuation (DCF + EV/Revenue comps), Assumptions
**Revenue structure:** Starting ARR + new ARR + expansion ARR - churned ARR = ending ARR. Convert to revenue via timing assumptions.
**Key metrics to extract:** ARR, ARR growth, net dollar retention, gross margin, operating margin, Rule of 40, FCF margin, EV/NTM Revenue, EV/NTM ARR
**Valuation approach:** EV/Revenue multiples dominant for growth-stage. DCF for mature. Rule of 40 as quality screen.
**Common nuance:** Many SaaS models split revenue into subscription vs professional services. Subscription is recurring; services are not. Ensure the revenue build distinguishes them.

### Consumer / Retail

**Typical blocks:** Revenue Build (store-based), P&L, Working Capital, Cash Flow, Valuation (P/E + EV/EBITDA comps)
**Revenue structure:** Existing stores × revenue/store × (1 + same-store sales growth) + new store openings × revenue ramp. E-commerce as separate segment.
**Key metrics to extract:** Same-store sales (comps), revenue per square foot, traffic, average transaction, store count growth, gross margin, EBITDA margin
**Valuation approach:** P/E for stable retailers, EV/EBITDA for leveraged or asset-heavy. SSS growth is the primary sentiment driver.
**Common nuance:** Seasonal patterns are critical (Q4 holiday). Models often show quarterly granularity to capture seasonality.

### Industrials / Manufacturing

**Typical blocks:** Revenue Build (units-based), P&L, Balance Sheet, PP&E Schedule, Cash Flow, Valuation (DCF + EV/EBITDA)
**Revenue structure:** Units × ASP across product lines. Backlog conversion as a leading indicator.
**Key metrics to extract:** Revenue growth, backlog, book-to-bill ratio, capacity utilization, gross margin, EBITDA margin, capex intensity, ROIC
**Valuation approach:** EV/EBITDA dominant. DCF for long-cycle businesses. Book-to-bill as cycle indicator.
**Common nuance:** Cyclicality means historical margins may not represent the future. Models often include a mid-cycle normalization.

### Banks / Financials

**Typical blocks:** Net Interest Income Build, Fee Income, Provision for Losses, P&L, Balance Sheet, Capital Ratios, Valuation (P/TBV + P/E)
**Revenue structure:** Interest-earning assets × NIM = NII. Fee income by product line (wealth management, investment banking, trading).
**Key metrics to extract:** NII, NIM, loan growth, deposit growth, provision rate, efficiency ratio, CET1 ratio, P/TBV, ROE, ROTCE
**Valuation approach:** P/TBV (price to tangible book value) is the primary metric. P/E secondary. ROE drives the multiple.
**Common nuance:** Bank models require a different P&L structure — net interest income replaces traditional revenue. Balance sheet drives revenue, not the other way around.

### Energy (E&P)

**Typical blocks:** Production Forecast, Revenue Build (volume × price), P&L, Reserve Schedule, Cash Flow (DCF), Valuation (NAV + EV/EBITDA)
**Revenue structure:** Production volume (boe/d) × realized price per commodity. Hedging overlay for locked-in prices.
**Key metrics to extract:** Production growth, realized price, finding & development costs, cash operating costs, FCF yield, NAV per share
**Valuation approach:** NAV (net asset value based on reserve value) is primary. EV/EBITDA and FCF yield as supplements.
**Common nuance:** Commodity price decks are the swing assumption. Models often have a price deck tab showing assumed oil/gas prices per year.

### Pharma / Healthcare

**Typical blocks:** Product Revenue Build (by drug/geography), Pipeline NPV, P&L, Cash Flow, Valuation (SOTP: base business + pipeline)
**Revenue structure:** Each product: units × price × market share by geography. Pipeline: risk-adjusted NPV (probability of success × peak revenue × margin × duration).
**Key metrics to extract:** Revenue by product, revenue growth, pipeline value, R&D as % of revenue, operating margin, price target, patent expiration dates
**Valuation approach:** SOTP is standard — value existing products separately from pipeline. Pipeline valuation uses risk-adjusted NPV.
**Common nuance:** Patent cliffs (loss of exclusivity) create discontinuities in the revenue forecast. Models must show when generics enter.

## By Strategy

### Equity Long/Short

**Focus:** EPS estimates relative to consensus, relative valuation, short-term events/triggers
**Typical model:** EPS single-sheet or simplified three-statement
**Key outputs:** EPS, P/E, EPS revision direction, upside/downside to consensus, conviction level
**How Wags helps:** Parse multiple analyst models, consolidate EPS estimates, compare to consensus, build comparison tables

### Credit / Distressed

**Focus:** Cash flow coverage, covenant compliance, recovery analysis
**Typical model:** Full three-statement with detailed debt schedule and covenant tracking
**Key outputs:** Interest coverage ratio, debt/EBITDA, FCF to debt service, liquidity runway, recovery value by tranche
**How Wags helps:** Build covenant compliance dashboards, stress test cash flow scenarios, compare recovery estimates

### Event-Driven

**Focus:** Probability-weighted scenario analysis around specific events
**Typical model:** Scenario model with probability assignments per outcome
**Key outputs:** Expected value across scenarios, probability-weighted return, risk/reward skew
**How Wags helps:** Build scenario probability tables, calculate expected values, generate sensitivity analysis around event timing and probability

### Activist

**Focus:** Margin improvement, capital allocation optimization, strategic alternatives
**Typical model:** Three-statement with "as-is" vs "improved" scenarios
**Key outputs:** Current vs target margins, capital reallocation impact, sum-of-the-parts breakup value
**How Wags helps:** Model margin improvement scenarios, compare operational efficiency metrics, build SOTP breakup analysis

## Model Comparison Framework

When comparing models across securities, normalize to common metrics:

| Metric | How to Normalize |
|--------|-----------------|
| Revenue growth | Same period (NTM, CY+1, CY+2) |
| Margins | Use consistent definitions (gross, EBITDA, operating, net) |
| Valuation | Forward multiples on same time horizon (NTM P/E, NTM EV/EBITDA) |
| Price target | Express as % upside/downside from current price |
| Events | Plot on a common timeline regardless of sector |

See `references/consolidation-patterns.md` for detailed consolidation methodology.
