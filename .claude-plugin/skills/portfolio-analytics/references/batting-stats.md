# Batting Statistics

Methodology for measuring trade execution quality through completed round-trip trade analysis.

## Round-Trip Identification

A round-trip trade is identified by the zero-crossing method:

1. Track the cumulative position (shares held) for each security over time
2. A round-trip **opens** when shares go from 0 to non-zero
3. A round-trip **closes** when shares return to 0
4. Each open→close cycle is one completed trade

```sql
-- Identify round-trips via zero-crossing
WITH position_changes AS (
    SELECT
        security_id,
        trade_date,
        eod_shares,
        LAG(eod_shares, 1, 0) OVER (PARTITION BY security_id ORDER BY trade_date) as prev_shares
    FROM daily_positions
),
trip_boundaries AS (
    SELECT
        security_id,
        trade_date,
        eod_shares,
        prev_shares,
        CASE
            WHEN prev_shares = 0 AND eod_shares != 0 THEN 'OPEN'
            WHEN prev_shares != 0 AND eod_shares = 0 THEN 'CLOSE'
            ELSE NULL
        END as boundary_type
    FROM position_changes
    WHERE (prev_shares = 0 AND eod_shares != 0)
       OR (prev_shares != 0 AND eod_shares = 0)
)
SELECT
    security_id,
    open_date,
    close_date,
    total_pnl
FROM matched_round_trips;  -- pair each OPEN with its next CLOSE
```

**Critical rule:** Only fully closed positions count as round-trips. A position that has been trimmed but not fully exited is NOT a completed trade.

## Core Metrics

```sql
WITH round_trips AS (
    -- (round-trip query from above)
    SELECT security_id, open_date, close_date, total_pnl
    FROM matched_round_trips
    WHERE close_date BETWEEN :start_date AND :end_date
)
SELECT
    COUNT(*) as total_trades,
    SUM(CASE WHEN total_pnl > 0 THEN 1 ELSE 0 END) as wins,
    SUM(CASE WHEN total_pnl <= 0 THEN 1 ELSE 0 END) as losses,

    -- Hit rate
    ROUND(SUM(CASE WHEN total_pnl > 0 THEN 1 ELSE 0 END)::FLOAT / COUNT(*), 3) as hit_rate,

    -- Average win and average loss
    AVG(CASE WHEN total_pnl > 0 THEN total_pnl END) as avg_win,
    AVG(CASE WHEN total_pnl <= 0 THEN total_pnl END) as avg_loss,

    -- Win/loss ratio
    CASE
        WHEN AVG(CASE WHEN total_pnl <= 0 THEN total_pnl END) = 0 THEN NULL
        ELSE ABS(AVG(CASE WHEN total_pnl > 0 THEN total_pnl END) /
                  AVG(CASE WHEN total_pnl <= 0 THEN total_pnl END))
    END as win_loss_ratio,

    -- Slugging ratio
    CASE
        WHEN SUM(CASE WHEN total_pnl <= 0 THEN ABS(total_pnl) ELSE 0 END) = 0 THEN NULL
        ELSE SUM(CASE WHEN total_pnl > 0 THEN total_pnl ELSE 0 END) /
             SUM(CASE WHEN total_pnl <= 0 THEN ABS(total_pnl) ELSE 0 END)
    END as slugging_ratio

FROM round_trips;
```

## Metric Interpretation

| Metric | Good | Context |
|--------|------|---------|
| Hit rate | >50% | But a 40% hit rate with high slugging can be very profitable |
| Win/loss ratio | >1.5x | Average win is 1.5x the average loss |
| Slugging ratio | >1.0x | Total $ from wins exceeds total $ from losses |

The combination matters more than any single metric. A fund with 35% hit rate but 4x win/loss ratio is highly profitable — they lose often but lose small, and win big. Present all three together.

## Edge Cases

**Partial exits:** If a position goes from 1000 shares to 500 shares to 0, that is ONE round-trip (one open, one close), not two. The PnL is the total accumulated PnL across the entire holding period.

**No completed trades:** If no positions have returned to zero in the period, total trades = 0 and all derived metrics are undefined. Report: "No completed round-trips in this period. N positions remain open."

**Materiality threshold:** Some positions close with negligible PnL (e.g., $0.50 on a million-dollar fund). Ask the user whether to include micro-PnL round-trips or filter them out with a minimum threshold.

**Long vs short round-trips:** Calculate batting stats separately for long and short trades when the user wants to evaluate directional skill.

## By Period

Calculate batting stats for different time horizons:
- MTD: round-trips closed this month
- QTD: round-trips closed this quarter
- YTD: round-trips closed this year

The holding period of a round-trip may span multiple reporting periods. The trade counts in the period when it CLOSES, not when it opens.

## Visualization

Present batting stats as a table with conditional formatting:
- Hit rate: green if >50%, red if <50%
- Slugging: green if >1.0, red if <1.0
- Include total PnL from wins and total PnL from losses for context

See `hedge-fund-viz` skill for table formatting conventions.
