---
name: risk-analytics
description: >
  Provides domain expertise for factor risk models and risk decomposition.
  This skill should be used when the user mentions "factor exposure",
  "factor risk", "systematic risk", "idiosyncratic risk", "risk model",
  "risk decomposition", "factor PnL", "factor attribution", "risk report",
  "risk contribution", "covariance", "beta", "factor return",
  "Momentum exposure", or "Value exposure".
version: 0.1.0
---

# Risk Analytics

Core domain knowledge for multi-factor risk models, risk decomposition, and factor-based performance attribution. Provider-agnostic — works with Wolfe QES, Barra, Axioma, Bloomberg Risk, or any multi-factor model.

## Factor Risk Model Structure

A multi-factor risk model explains security returns as a combination of systematic factors plus an idiosyncratic (security-specific) component:

```
Security Return = SUM(factor_exposure_i × factor_return_i) + idiosyncratic_return
```

**Factor categories:**

| Category | Examples | What They Capture |
|----------|----------|-------------------|
| Market | Market beta | Broad market directional exposure |
| Style | Size, Value, Momentum, Volatility, Liquidity, Quality, Growth | Common investment style tilts |
| Sector | GICS sectors (11 sectors) | Industry group membership |
| Country/Region | US, Europe, Asia, EM | Geographic exposure |
| Currency | USD, EUR, JPY, GBP | FX exposure for international portfolios |

The specific factors and their definitions vary by provider. The concepts are universal.

## Factor Exposures

Factor exposures (also called factor loadings or betas) measure a security's sensitivity to each factor. Reported as z-scores: standardized, mean-zero, unit-variance.

**Interpreting z-scores:**
- Exposure of +1.5 to Momentum = the security ranks 1.5 standard deviations above average on momentum characteristics
- Exposure of -0.8 to Value = the security is 0.8 standard deviations below average on value characteristics (growth-oriented)
- Exposure of 0 = neutral, in line with the universe average

**Portfolio-level exposure** = weighted average of position-level exposures:
```
Portfolio_exposure_factor = SUM(position_weight × position_exposure_factor)
```

Where position_weight = market value / NAV (signed: positive for longs, negative for shorts).

**Time conventions:**
- SOD exposures: used for PnL attribution (exposure at start of day × factor return that day)
- EOD exposures: used for current positioning analysis (where is the portfolio exposed right now?)

## Risk Decomposition

Total portfolio risk decomposes into systematic and idiosyncratic components:

```
Total Risk² = Systematic Risk² + Idiosyncratic Risk²
```

**Systematic risk** is driven by factor exposures. It is the risk that comes from being exposed to common market factors — if you're long Momentum, you carry Momentum risk.

**Idiosyncratic risk** is position-specific. It's the risk that comes from individual security events — earnings surprises, management changes, product failures — that are not explained by factor exposures.

**Why this matters for hedge funds:**
- A portfolio with high systematic risk is making a bet on factors (intentionally or not)
- A portfolio with high idiosyncratic risk is making security-specific bets (stock-picking)
- Most fundamental hedge funds WANT idiosyncratic risk (that's where alpha lives) and want to MINIMIZE unintended systematic risk

## Factor PnL Attribution

Factor PnL explains how much of the portfolio's daily PnL came from factor movements:

```
Factor PnL_factor = SUM(SOD_position_exposure_factor × factor_return × position_market_value)
```

Simplified at portfolio level:
```
Factor PnL_factor = portfolio_SOD_exposure_factor × factor_return × portfolio_NAV
```

**Total PnL decomposition:**
```
Total PnL = SUM(Factor PnL for each factor) + Idiosyncratic PnL
```

This is additive across factors, positions, and dates (factor PnL is a flow variable).

**Time period aggregation:** Sum daily factor PnL values for MTD, QTD, YTD.

**Dimension aggregation:** Factor PnL by factor, by position, by sector — all via summation.

## Factor Covariance Matrix

The factor covariance matrix captures the correlation structure between factors. It is the engine of portfolio-level risk calculation:

```
Portfolio Systematic Variance = w' × B × F × B' × w
```

Where:
- w = vector of position weights
- B = matrix of factor exposures (positions × factors)
- F = factor covariance matrix (factors × factors)

The covariance matrix is provided by the risk model vendor (daily or weekly updates). It captures correlations like "when Value rallies, Momentum often sells off" — these cross-factor dynamics are critical for understanding portfolio risk.

## Risk Contribution

Risk contribution measures how much each position adds to total portfolio risk:

```
Marginal Risk Contribution_i = partial derivative of portfolio risk with respect to weight_i
Risk Contribution_i = weight_i × Marginal Risk Contribution_i
```

Sum of all position risk contributions = total portfolio risk.

**Use cases:**
- Identify which positions are the largest risk contributors
- Find positions whose risk contribution is disproportionate to their weight
- Risk budgeting: allocate risk across sectors or strategies

## Provider-Agnostic Approach

Different risk model providers use different factor definitions, estimation windows, and update frequencies. Wags works with any provider by focusing on the universal concepts:

| Concept | Universal | Provider-Specific |
|---------|-----------|-------------------|
| Factor exposure as z-score | Yes | Exact factor definitions vary |
| Systematic vs idiosyncratic decomposition | Yes | Estimation methodology varies |
| Factor PnL = exposure × return | Yes | Factor return calculation varies |
| Covariance matrix for portfolio risk | Yes | Estimation window and decay vary |

When the user provides risk model data, identify the provider (Wolfe, Barra, Axioma, Bloomberg) and note any provider-specific conventions, but apply universal analytics.

## References

Load these on demand when deeper detail is needed:

- `references/factor-risk-methodology.md` — Complete factor risk model documentation. Factor categories, z-score mechanics, exposure calculations, PnL attribution formulas, and portfolio-level risk metrics.
- `references/risk-decomposition.md` — Systematic vs idiosyncratic decomposition, position-level risk contribution, marginal risk contribution, and risk budgeting.
- `references/risk-report-templates.md` — Structured templates for daily risk summary, factor exposure monitor, risk contribution breakdown, and stress test scenarios.
