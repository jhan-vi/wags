---
name: portfolio-analytics
description: >
  Provides domain expertise for portfolio performance and attribution analysis.
  This skill should be used when the user mentions "portfolio performance",
  "returns", "PnL", "exposure", "batting stats", "hit rate", "slugging",
  "Sharpe", "Sortino", "NAV", "market value", "sector attribution",
  "Brinson attribution", "benchmark", "active return", or "position sizing".
version: 0.1.0
---

# Portfolio Analytics

Core domain knowledge for portfolio performance measurement, attribution, and risk-adjusted metrics at fundamental hedge funds.

## Foundational Concept: Stock vs Flow Variables

Every metric in portfolio analytics is either a stock variable (point-in-time snapshot) or a flow variable (accumulated over a period). This distinction determines how metrics aggregate across time and dimensions.

**Stock variables** (snapshots — do NOT sum across time):
- Market value, NAV, exposure (long, short, gross, net)
- Factor exposures, position weights, share counts
- To aggregate across time: use the value at the period end (or period start, depending on convention)

**Flow variables** (accumulated — DO sum across time):
- PnL (realized + unrealized), trading volume, number of trades
- To aggregate across time: sum the daily values

Violating this distinction is the most common error in portfolio analytics. Never sum a stock variable across dates.

## Return Calculations

Two approaches, each with a specific use case:

**Simple returns** = PnL / Average Invested Cost
- Use for: ad hoc position-level snapshots, quick performance checks
- Denominator is average invested cost (not market value), which avoids distortion from intra-period trading
- Edge case: if invested cost is zero (fully exited position), return is undefined — report PnL only

**Time-weighted returns (TWR)** = geometric compounding of daily returns
- Use for: official fund/portfolio performance reporting, benchmark comparison
- Daily return = Daily PnL / SOD NAV (start-of-day net asset value)
- Period return = product of (1 + daily return) across all days in the period, minus 1
- TWR eliminates the effect of cash flows — it measures investment decision quality
- Edge case: if SOD NAV is zero or missing for a day, that day must be excluded from the chain

**Decision criterion:** Use TWR for any return that will be compared to a benchmark or reported externally. Use simple returns for quick internal position-level checks.

## PnL Aggregation

PnL is a flow variable. Aggregate by summing:

**Time periods:**
- DTD (day-to-date): single day's PnL
- WTD (week-to-date): sum of DTD from Monday through current day
- MTD (month-to-date): sum of DTD from first trading day of month
- QTD (quarter-to-date): sum of DTD from first trading day of quarter
- YTD (year-to-date): sum of DTD from first trading day of year
- ITD (inception-to-date): sum of all DTD since fund inception

**Dimensions:**
- By security: PnL for each individual position
- By sector/industry: sum PnL of all positions within the grouping
- By fund/strategy: sum PnL of all positions in the fund or strategy sleeve
- By position block: sum PnL of positions grouped by the user's custom classification (long core, short tactical, etc.)

Always specify which period and dimension when presenting PnL. "PnL" alone is ambiguous.

## Exposure Metrics

All exposure metrics are stock variables expressed as % of NAV:

- **Long exposure** = sum of positive market values / NAV
- **Short exposure** = sum of negative market values / NAV (reported as a positive percentage by convention, or negative — ask the user's preference)
- **Gross exposure** = long exposure + |short exposure| (total market participation)
- **Net exposure** = long exposure - |short exposure| (directional bias)

Track exposure across time to see how positioning evolves. Aggregate by sector, industry, country, or any dimension the user defines.

Concentration analysis: identify the largest positions by weight, the most concentrated sectors, and outlier exposures.

## Batting Statistics

Batting stats measure trade execution quality by analyzing completed round-trip trades.

**Round-trip identification** via zero-crossing: a round trip starts when a position opens (shares go from 0 to non-zero) and ends when it returns to zero. Each zero-crossing is one trade.

**Core metrics:**
- **Total trades**: count of completed round-trips in the period
- **Wins**: trades with positive PnL
- **Losses**: trades with negative PnL
- **Hit rate**: wins / total trades (what % of trades made money)
- **Win/loss ratio**: average winning PnL / average losing PnL (how big are wins vs losses)
- **Slugging ratio**: total PnL from wins / |total PnL from losses| (aggregate win magnitude vs loss magnitude)

**Edge cases:**
- Partial exits (position reduced but not closed) are NOT round-trips — only full zero-crossings count
- A position that has never returned to zero has zero completed trades
- Positions with negligible PnL near zero: define a materiality threshold with the user

See `references/batting-stats.md` for detailed methodology and SQL patterns.

## Risk-Adjusted Metrics

- **Sharpe ratio** = (portfolio return - risk-free rate) / portfolio volatility. Annualize by multiplying daily Sharpe by sqrt(252).
- **Sortino ratio** = (portfolio return - risk-free rate) / downside deviation. Uses only negative returns for the denominator — rewards upside volatility.
- **Information ratio** = active return / tracking error. Measures return per unit of active risk vs benchmark.
- **Max drawdown** = largest peak-to-trough decline in cumulative return.

## Benchmark-Relative Analytics

When a benchmark is provided:
- **Active return** = portfolio return - benchmark return
- **Active weight** = portfolio weight - benchmark weight (by sector/position)
- **Brinson attribution** decomposes active return into three effects:
  - **Allocation effect**: was the portfolio overweight the right sectors? (active weight × benchmark sector return)
  - **Selection effect**: did the portfolio pick the right stocks within sectors? (benchmark weight × active sector return)
  - **Interaction effect**: the cross-term (active weight × active sector return)
- Multi-period attribution requires geometric linking — simple addition across periods introduces error

See `references/benchmark-attribution.md` for full Brinson methodology with SQL patterns.

## References

Load these on demand when deeper detail is needed:

- `references/returns-methodology.md` — PnL and return calculation patterns with SQL examples for every time period and aggregation level. Covers edge cases and both simple and TWR approaches.
- `references/exposure-methodology.md` — Exposure calculations, dimension aggregations, time series tracking, and concentration analysis.
- `references/batting-stats.md` — Round-trip identification methodology, core metrics, SQL patterns, and edge case handling.
- `references/benchmark-attribution.md` — Full Brinson attribution model with allocation, selection, and interaction effects. Multi-period geometric linking.
- `references/glossary.md` — Standardized definitions mapping terms to data concepts. Quick reference for all abbreviations.
