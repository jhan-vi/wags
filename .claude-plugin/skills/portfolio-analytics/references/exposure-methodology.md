# Exposure Methodology

Exposure calculations, dimension aggregations, time series tracking, and concentration analysis.

## Core Exposure Metrics

All exposure metrics are stock variables (point-in-time snapshots) expressed as a percentage of NAV.

```sql
SELECT
    trade_date,
    SUM(CASE WHEN market_value > 0 THEN market_value ELSE 0 END) / nav as long_exposure,
    SUM(CASE WHEN market_value < 0 THEN ABS(market_value) ELSE 0 END) / nav as short_exposure,
    SUM(ABS(market_value)) / nav as gross_exposure,
    SUM(market_value) / nav as net_exposure
FROM positions p
JOIN fund_nav f ON p.trade_date = f.trade_date
WHERE p.trade_date = :target_date
GROUP BY trade_date;
```

**Sign conventions:**
- Long exposure: always positive
- Short exposure: convention varies — some firms report as positive (absolute), others as negative. Ask the user's preference on first use.
- Gross exposure: always positive (sum of absolutes)
- Net exposure: positive = net long, negative = net short

## Dimension Aggregations

Exposure by sector, industry, country, or custom grouping:

```sql
-- Exposure by sector
SELECT
    s.sector,
    SUM(CASE WHEN p.market_value > 0 THEN p.market_value ELSE 0 END) / f.nav as long_pct,
    SUM(CASE WHEN p.market_value < 0 THEN ABS(p.market_value) ELSE 0 END) / f.nav as short_pct,
    SUM(p.market_value) / f.nav as net_pct
FROM positions p
JOIN security_master s ON p.security_id = s.security_id
JOIN fund_nav f ON p.trade_date = f.trade_date
WHERE p.trade_date = :target_date
GROUP BY s.sector
ORDER BY ABS(SUM(p.market_value) / f.nav) DESC;
```

**Common dimensions:**
- GICS Sector / Industry / Sub-Industry
- Country / Region
- Market cap bucket (mega, large, mid, small, micro)
- Position block (user-defined: long core, short tactical, pairs, hedges)
- Strategy sleeve (fundamental long/short, event-driven, special situations)

## Time Series Tracking

Track exposure evolution over time to understand positioning changes:

```sql
SELECT
    trade_date,
    SUM(market_value) / nav as net_exposure,
    SUM(ABS(market_value)) / nav as gross_exposure
FROM positions p
JOIN fund_nav f ON p.trade_date = f.trade_date
WHERE trade_date BETWEEN :start_date AND :end_date
GROUP BY trade_date
ORDER BY trade_date;
```

Visualize as a line chart (net exposure over time) or stacked area (long and short exposure over time). Use the `hedge-fund-viz` skill for visualization selection.

## Concentration Analysis

Identify concentration risk by measuring how much of the portfolio is in the largest positions or sectors:

**Top N positions by weight:**
```sql
SELECT
    security_id,
    ticker,
    market_value,
    ABS(market_value) / nav as weight_pct
FROM positions p
JOIN fund_nav f ON p.trade_date = f.trade_date
WHERE p.trade_date = :target_date
ORDER BY ABS(market_value) DESC
LIMIT :top_n;
```

**Concentration metrics:**
- Top 5 / Top 10 position weight as % of NAV
- Herfindahl-Hirschman Index (HHI) = sum of squared weights (higher = more concentrated)
- Largest single position weight vs portfolio average weight
- Number of positions (total, long, short)

## Dollar Exposure vs Notional Exposure

For most equity positions, market value = notional exposure. But for derivatives:
- Options: delta-adjusted notional = delta × underlying price × contracts × multiplier
- Futures: notional = contracts × contract size × price
- Swaps: notional per swap terms

When derivatives are in the portfolio, ask whether the user wants market value exposure or delta-adjusted notional exposure.
