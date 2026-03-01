# Returns Methodology

Detailed PnL and return calculation patterns for hedge fund portfolio analytics.

## PnL Calculation

PnL is the foundation. All returns derive from PnL.

**Daily PnL components:**
- Unrealized PnL: change in market value of open positions (EOD MV - SOD MV, adjusted for trades)
- Realized PnL: profit/loss from closed positions (proceeds - cost basis)
- Total daily PnL = unrealized + realized

**PnL by time period (all are sums of daily PnL):**

```sql
-- DTD
SELECT security_id, daily_pnl
FROM position_pnl
WHERE trade_date = :target_date;

-- MTD
SELECT security_id, SUM(daily_pnl) as mtd_pnl
FROM position_pnl
WHERE trade_date >= :month_start AND trade_date <= :target_date
GROUP BY security_id;

-- YTD (same pattern, different start date)
SELECT security_id, SUM(daily_pnl) as ytd_pnl
FROM position_pnl
WHERE trade_date >= :year_start AND trade_date <= :target_date
GROUP BY security_id;
```

**PnL by dimension (sum across the grouping):**

```sql
-- By sector
SELECT sector, SUM(daily_pnl) as sector_pnl
FROM position_pnl p
JOIN security_master s ON p.security_id = s.security_id
WHERE trade_date BETWEEN :start_date AND :end_date
GROUP BY sector
ORDER BY sector_pnl DESC;
```

## Simple Returns

**Formula:** Simple Return = Total PnL / Average Invested Cost

Average invested cost = average of daily invested cost over the period. Invested cost for a position is the total capital deployed (shares × average purchase price), adjusted for adds and trims.

```sql
SELECT
    security_id,
    SUM(daily_pnl) as total_pnl,
    AVG(invested_cost) as avg_invested_cost,
    CASE
        WHEN AVG(invested_cost) = 0 THEN NULL  -- undefined
        ELSE SUM(daily_pnl) / AVG(invested_cost)
    END as simple_return
FROM position_pnl
WHERE trade_date BETWEEN :start_date AND :end_date
GROUP BY security_id;
```

**When to use:** Quick position-level performance checks. Not suitable for fund-level reporting or benchmark comparison.

**Edge cases:**
- Zero invested cost → return is undefined, report PnL only
- Negative invested cost (net short proceeds exceed cost) → return calculation is valid but sign convention may confuse users; clarify direction
- Very small invested cost → return can appear extremely large; flag outliers

## Time-Weighted Returns (TWR)

**Formula:** TWR = product of (1 + daily_return) - 1, where daily_return = daily_pnl / sod_nav

```sql
-- Step 1: Calculate daily returns
SELECT
    trade_date,
    daily_pnl,
    sod_nav,
    CASE
        WHEN sod_nav = 0 OR sod_nav IS NULL THEN NULL
        ELSE daily_pnl / sod_nav
    END as daily_return
FROM fund_daily
WHERE trade_date BETWEEN :start_date AND :end_date;

-- Step 2: Compound geometrically
-- TWR = EXP(SUM(LN(1 + daily_return))) - 1
-- (Use only days where daily_return is not null)
SELECT
    EXP(SUM(LN(1 + daily_return))) - 1 as twr
FROM daily_returns
WHERE daily_return IS NOT NULL;
```

**When to use:** Official fund/portfolio performance reporting. Benchmark comparison. Any return that will be reported externally or used in risk-adjusted metrics.

**SOD NAV vs EOD NAV:**
- SOD NAV = NAV at market open, before any trading. This is the denominator for daily returns.
- EOD NAV = NAV at market close, after all trading and price changes.
- SOD NAV captures the capital base that generated the day's PnL.

**Edge cases:**
- Missing SOD NAV for a day → exclude that day from the geometric chain
- SOD NAV is zero → exclude (fund had no capital)
- Very large single-day returns (>10%) → validate data before compounding; errors compound geometrically

## Multi-Level Returns

Returns at different aggregation levels:
- **Position-level:** use simple returns (PnL / invested cost)
- **Sector-level:** TWR using sector-level PnL and sector-level SOD market value
- **Fund-level:** TWR using fund-level PnL and fund-level SOD NAV

Position-level simple returns do NOT aggregate to fund-level TWR by simple averaging. They are different methodologies answering different questions.

## Annualization

- Annualized return = (1 + period return)^(252 / trading days in period) - 1
- Annualized volatility = daily volatility × sqrt(252)
- Use 252 trading days per year (standard convention)
