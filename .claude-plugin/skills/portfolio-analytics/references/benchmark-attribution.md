# Benchmark Attribution

Full Brinson attribution model for decomposing active return relative to a benchmark.

## Overview

Brinson attribution answers: "Why did the portfolio outperform (or underperform) the benchmark?" It decomposes active return into three effects:

1. **Allocation effect** — Were you overweight the right sectors?
2. **Selection effect** — Did you pick the right stocks within sectors?
3. **Interaction effect** — The cross-term between allocation and selection

Active Return = Allocation + Selection + Interaction

## Setup

Required data per sector (or grouping dimension):
- `w_p` = portfolio weight in sector
- `w_b` = benchmark weight in sector
- `r_p` = portfolio return in sector
- `r_b` = benchmark return in sector
- `R_b` = total benchmark return

## Single-Period Attribution

**Allocation effect** (by sector):
```
Allocation_i = (w_p_i - w_b_i) × (r_b_i - R_b)
```
Interpretation: If you were overweight a sector that outperformed the benchmark average, allocation is positive.

**Selection effect** (by sector):
```
Selection_i = w_b_i × (r_p_i - r_b_i)
```
Interpretation: If your stock picks in a sector outperformed the benchmark's sector return, selection is positive. Uses benchmark weight to isolate stock-picking skill from allocation decisions.

**Interaction effect** (by sector):
```
Interaction_i = (w_p_i - w_b_i) × (r_p_i - r_b_i)
```
Interpretation: The combined effect of being overweight AND picking better stocks. Positive when overweight sectors where you also outperformed.

**Total attribution:**
```
Active Return = SUM(Allocation_i) + SUM(Selection_i) + SUM(Interaction_i)
```

## SQL Pattern

```sql
WITH sector_data AS (
    SELECT
        sector,
        portfolio_weight as w_p,
        benchmark_weight as w_b,
        portfolio_return as r_p,
        benchmark_return as r_b
    FROM attribution_inputs
    WHERE period = :target_period
),
benchmark_total AS (
    SELECT SUM(benchmark_weight * benchmark_return) as R_b
    FROM attribution_inputs
    WHERE period = :target_period
)
SELECT
    s.sector,
    (s.w_p - s.w_b) * (s.r_b - b.R_b) as allocation_effect,
    s.w_b * (s.r_p - s.r_b) as selection_effect,
    (s.w_p - s.w_b) * (s.r_p - s.r_b) as interaction_effect,
    -- Total active contribution from this sector
    (s.w_p - s.w_b) * (s.r_b - b.R_b) +
    s.w_b * (s.r_p - s.r_b) +
    (s.w_p - s.w_b) * (s.r_p - s.r_b) as total_active_contribution
FROM sector_data s
CROSS JOIN benchmark_total b
ORDER BY total_active_contribution DESC;
```

## Multi-Period Attribution

Simple addition of single-period attribution effects across multiple periods introduces compounding error. For multi-period (e.g., monthly attribution that sums to quarterly), use geometric linking methods:

**Carino method** (most common):
- Apply a smoothing factor to each period's attribution effects so they sum to the correct multi-period active return
- The smoothing factor adjusts for the compounding of returns across periods

**Practical approach for Wags:**
1. Calculate single-period attribution for each sub-period (daily, weekly, or monthly)
2. Present the breakdown by sub-period for transparency
3. If a single multi-period number is required, use the Carino smoothing factor
4. Always note whether the multi-period figure uses arithmetic (simple sum) or geometric (Carino-linked) methodology

## Visualization

Best presented as a **waterfall chart**:
- Starting bar: benchmark return
- Allocation effect bar (up or down)
- Selection effect bar (up or down)
- Interaction effect bar (up or down)
- Ending bar: portfolio return

Color: green for positive effects, red for negative. Total bars in blue/dark gray.

For sector-level detail: horizontal bar chart sorted by total active contribution, showing allocation + selection + interaction stacked per sector.

See `hedge-fund-viz` skill for waterfall and stacked bar conventions.

## Common Pitfalls

- **Missing sectors:** If the portfolio holds a sector not in the benchmark (or vice versa), the weight in the missing entity is 0. The math still works.
- **Benchmark selection:** The attribution is only as meaningful as the benchmark choice. A poorly chosen benchmark makes allocation effects meaningless.
- **Cash drag:** If the portfolio holds cash and the benchmark is fully invested, cash creates a persistent negative allocation effect in rising markets. Consider whether to include cash as a "sector" or exclude it.
- **Currency effects:** For international portfolios, currency can be a significant source of active return. A full multi-currency attribution adds a currency effect term.
