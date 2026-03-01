# Risk Decomposition

How to break total portfolio risk into systematic and idiosyncratic components, measure position-level risk contribution, and implement risk budgeting.

## Systematic vs Idiosyncratic Risk

**Systematic risk** arises from exposure to common factors. If the portfolio has a large positive Momentum exposure, and Momentum sells off, the portfolio loses money — that's systematic risk.

**Idiosyncratic risk** arises from security-specific events. If a position misses earnings badly, the loss is idiosyncratic — no factor explains it.

**Decomposition:**
```
Total Risk² = Systematic Risk² + Idiosyncratic Risk²
```

This holds because systematic and idiosyncratic returns are uncorrelated by construction (the idiosyncratic component is the regression residual).

**Percentage breakdown:**
```
Systematic Risk % = Systematic Risk² / Total Risk²
Idiosyncratic Risk % = Idiosyncratic Risk² / Total Risk²
```

**Typical hedge fund ranges:**
- Equity long/short: 30-60% systematic, 40-70% idiosyncratic
- Market-neutral: 10-30% systematic, 70-90% idiosyncratic
- Long-only or high-beta: 60-80% systematic, 20-40% idiosyncratic

A fundamental stock-picker WANTS high idiosyncratic risk (that's alpha) and low systematic risk (unintended factor bets). If systematic risk is unexpectedly high, investigate which factor exposures are driving it.

## Position-Level Risk Contribution

Each position contributes to total portfolio risk. The contribution depends on the position's size, its factor exposures, its idiosyncratic risk, AND how it correlates with the rest of the portfolio.

**Marginal contribution to risk (MCTR):**
```
MCTR_i = (B_i × F × B' × h + sigma²_epsilon_i × h_i) / sigma_portfolio
```

Where B_i is position i's row of the exposure matrix.

**Component risk contribution:**
```
Risk_Contribution_i = h_i × MCTR_i
```

**Property:** SUM(Risk_Contribution_i) = Total Portfolio Risk

This is Euler decomposition — it fully allocates total risk to individual positions.

## Risk Contribution Analysis

**Top risk contributors:** Sort positions by absolute risk contribution. The top 10 positions by risk contribution often account for 50-70% of total risk.

**Risk efficiency:** Compare risk contribution to PnL contribution. A position contributing 10% of risk but only 2% of PnL is risk-inefficient.

**Risk contribution by dimension:**
- By sector: sum risk contributions of positions within each sector
- By long/short: separate risk contribution from long vs short book
- By factor: how much risk comes from each factor exposure

```sql
-- Simplified risk contribution ranking
SELECT
    security_id,
    ticker,
    market_value,
    risk_contribution,
    risk_contribution / total_portfolio_risk as risk_pct,
    period_pnl,
    period_pnl / total_period_pnl as pnl_pct
FROM position_risk
WHERE trade_date = :target_date
ORDER BY ABS(risk_contribution) DESC;
```

## Risk Budgeting

Risk budgeting allocates a total risk target across sectors, strategies, or position types:

**Example risk budget:**
- Total portfolio risk target: 8% annualized
- Systematic risk budget: 3% (keep factor bets small)
- Idiosyncratic risk budget: 7% (where alpha comes from)
- Sector concentration limit: no single sector >25% of risk contribution

**Monitoring:**
- Compare actual risk decomposition to budget daily
- Flag breaches: "Technology sector contributing 32% of total risk, exceeding 25% budget"
- Track risk budget utilization over time

## Stress Testing

Stress tests apply hypothetical factor movements to the current portfolio:

**Scenario construction:**
- Historical: "What if we replay the March 2020 factor moves?"
- Hypothetical: "What if Momentum drops 3 sigma and Value rallies 2 sigma?"
- Sensitivity: "What happens to PnL for each 1-sigma move in each factor?"

**Stress PnL calculation:**
```
Stress PnL = SUM(Portfolio_Dollar_Exposure_factor × Stress_Factor_Return)
```

Present as a table: scenario name, factor shocks applied, estimated portfolio PnL.

## Visualization Recommendations

- **Risk decomposition:** Stacked bar chart (systematic vs idiosyncratic as % of total)
- **Risk contribution by position:** Horizontal bar chart sorted by absolute contribution
- **Factor exposure snapshot:** Horizontal bar chart, one bar per factor, sorted by magnitude
- **Factor exposure evolution:** Heatmap (rows = factors, columns = dates, color = z-score)
- **Risk budget vs actual:** Grouped bar chart (budget vs actual by sector or factor)

See `hedge-fund-viz` skill for detailed visualization conventions.
