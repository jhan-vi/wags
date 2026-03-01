# Portfolio Analytics Glossary

Standardized definitions for portfolio analytics terms. Each entry maps the term to its data concept and typical column/table location.

## Time Period Abbreviations

| Abbreviation | Meaning | Calculation |
|-------------|---------|-------------|
| DTD | Day-to-date | Single day's value |
| WTD | Week-to-date | Aggregated from Monday to current day |
| MTD | Month-to-date | Aggregated from first trading day of month |
| QTD | Quarter-to-date | Aggregated from first trading day of quarter |
| YTD | Year-to-date | Aggregated from first trading day of year |
| ITD | Inception-to-date | Aggregated from fund inception |

## Point-in-Time Abbreviations

| Abbreviation | Meaning | Context |
|-------------|---------|---------|
| SOD | Start of day | Values at market open, before trading |
| EOD | End of day | Values at market close, after all activity |
| SOD NAV | Start-of-day net asset value | Denominator for daily TWR calculation |
| EOD MV | End-of-day market value | Closing position value |

## Core Metrics

| Term | Definition | Variable Type | Units |
|------|-----------|---------------|-------|
| NAV | Net asset value — total fund value (assets minus liabilities) | Stock | Dollars |
| Market Value (MV) | Current value of a position (shares × price) | Stock | Dollars |
| PnL | Profit and loss — change in value | Flow | Dollars |
| Realized PnL | PnL from closed positions (proceeds - cost basis) | Flow | Dollars |
| Unrealized PnL | PnL from open positions (current MV - cost basis) | Flow | Dollars |
| Invested Cost | Total capital deployed in a position | Stock | Dollars |
| Return | PnL expressed as a percentage | Flow (derived) | Percentage |
| TWR | Time-weighted return — geometric compounding of daily returns | Flow (derived) | Percentage |

## Exposure Metrics

| Term | Definition | Formula |
|------|-----------|---------|
| Long Exposure | Sum of positive market values as % of NAV | SUM(MV where MV > 0) / NAV |
| Short Exposure | Sum of absolute negative market values as % of NAV | SUM(|MV| where MV < 0) / NAV |
| Gross Exposure | Total market participation | Long + Short exposure |
| Net Exposure | Directional bias | Long - Short exposure |
| Active Weight | Portfolio weight minus benchmark weight | w_portfolio - w_benchmark |

## Risk-Adjusted Metrics

| Term | Definition | Formula |
|------|-----------|---------|
| Sharpe Ratio | Return per unit of total risk | (R_p - R_f) / sigma_p |
| Sortino Ratio | Return per unit of downside risk | (R_p - R_f) / sigma_downside |
| Information Ratio | Active return per unit of tracking error | (R_p - R_b) / TE |
| Tracking Error (TE) | Volatility of active returns | StdDev(R_p - R_b) |
| Max Drawdown | Largest peak-to-trough decline | Max cumulative decline from peak |

## Batting Statistics

| Term | Definition | Formula |
|------|-----------|---------|
| Round-trip | Complete open-to-close trade cycle | Position: 0 → non-zero → 0 |
| Hit Rate | Percentage of winning trades | Wins / Total trades |
| Win/Loss Ratio | Average win size vs average loss size | Avg(winning PnL) / |Avg(losing PnL)| |
| Slugging Ratio | Total win dollars vs total loss dollars | Sum(winning PnL) / |Sum(losing PnL)| |

## Attribution Terms

| Term | Definition |
|------|-----------|
| Brinson Attribution | Decomposition of active return into allocation, selection, and interaction effects |
| Allocation Effect | Return contribution from sector weight decisions |
| Selection Effect | Return contribution from security selection within sectors |
| Interaction Effect | Cross-term between allocation and selection |
| Active Return | Portfolio return minus benchmark return |

## Data Conventions

- **Blue font** in Excel models = hardcoded input (industry standard)
- **Black font** = calculated formula
- **Green font** = cross-sheet link
- Trading days per year = 252
- Annualization factor for volatility = sqrt(252)
- Percentage formatting: 2 decimal places for returns, 1 decimal for exposure
- Dollar formatting: commas for thousands, K/M/B suffixes for large values
