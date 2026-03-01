# Factor Risk Methodology

Complete factor risk model documentation covering the full stack from raw factor data through portfolio-level risk metrics.

## Factor Model Equation

The multi-factor model for any security i:

```
R_i = alpha_i + SUM(beta_ij × F_j) + epsilon_i
```

Where:
- R_i = return of security i
- alpha_i = security-specific expected return (not provided by risk models — this is the analyst's job)
- beta_ij = exposure of security i to factor j (z-score)
- F_j = return of factor j on that day
- epsilon_i = idiosyncratic return (unexplained by factors)

## Factor Categories in Detail

### Style Factors

| Factor | What It Measures | High Exposure Means |
|--------|-----------------|---------------------|
| Market | Sensitivity to broad market moves | High beta stock — moves more than the market |
| Size | Market capitalization | Small-cap stock (negative z-score = smaller) |
| Value | Price relative to fundamentals (B/P, E/P, D/P) | Cheap on fundamental metrics |
| Momentum | Recent price trend (typically 12M return minus 1M) | Strong recent price performance |
| Volatility | Historical return volatility | High-volatility stock |
| Liquidity | Trading volume relative to shares outstanding | Less liquid, harder to trade |
| Quality | Profitability, earnings stability, leverage | High-quality, stable earnings, low leverage |
| Growth | Earnings and revenue growth rates | Fast-growing company |

Exact definitions (which metrics, what lookback window, how they're combined) vary by provider.

### Sector Factors

Binary exposures: a security belongs to one GICS sector (exposure = 1) and has zero exposure to all others. At the portfolio level, sector exposure = weight of positions in that sector.

### Country and Currency Factors

Country exposure = where the company is domiciled or derives revenue (methodology varies).
Currency exposure = sensitivity to FX rate changes, often derived from revenue geography.

## Z-Score Mechanics

Risk model providers standardize factor exposures across their universe:

1. Calculate raw factor metric for each security (e.g., 12M momentum return)
2. Rank or normalize across the universe
3. Standardize to mean 0, standard deviation 1
4. Result: z-score exposure

**Cross-sectional interpretation:** An exposure of +2.0 means the security is in the top ~2.5% of the universe on that factor.

**Updates:** Factor exposures are updated daily (some providers) or weekly (others). SOD exposures for a given date reflect the most recent update before market open.

## Factor Returns

Factor returns measure how much each factor moved on a given day. Calculated by the risk model provider using cross-sectional regression:

```
For each day: regress security returns on factor exposures to obtain factor returns
```

Factor returns are reported in percentage terms (e.g., Momentum returned +0.15% today).

## Factor PnL Attribution (Detailed)

**Position-level factor PnL:**
```
Factor_PnL_ij = SOD_MV_i × beta_ij × F_j
```

Where:
- SOD_MV_i = start-of-day market value of position i
- beta_ij = SOD factor exposure of position i to factor j
- F_j = factor return on day j

**Portfolio-level factor PnL:**
```
Portfolio_Factor_PnL_j = SUM_i(Factor_PnL_ij)
                       = SUM_i(SOD_MV_i × beta_ij × F_j)
                       = F_j × SUM_i(SOD_MV_i × beta_ij)
                       = F_j × Portfolio_Dollar_Exposure_j
```

**Idiosyncratic PnL:**
```
Idiosyncratic_PnL_i = Actual_PnL_i - SUM_j(Factor_PnL_ij)
```

**Total PnL check:**
```
Total PnL = SUM_j(Portfolio_Factor_PnL_j) + SUM_i(Idiosyncratic_PnL_i)
```

This should equal the actual total PnL. Any discrepancy is a residual from model limitations.

## Portfolio-Level Risk Calculation

**Portfolio systematic variance:**
```
sigma²_systematic = h' × B × F × B' × h
```

Where:
- h = vector of position holdings (dollar values or weights)
- B = exposure matrix (n_positions × n_factors)
- F = factor covariance matrix (n_factors × n_factors)

**Portfolio idiosyncratic variance:**
```
sigma²_idiosyncratic = SUM_i(h_i² × sigma²_epsilon_i)
```

Where sigma²_epsilon_i = idiosyncratic variance of security i (from risk model).

**Total portfolio variance:**
```
sigma²_total = sigma²_systematic + sigma²_idiosyncratic
```

**Portfolio risk (standard deviation):**
```
sigma_total = sqrt(sigma²_total)
```

Annualize: multiply daily risk by sqrt(252).

## Provider-Specific Notes

**Wolfe QES:** Style factors include Earnings Yield, Book/Price, Dividend Yield, Momentum, Size, Volatility, Leverage, Liquidity, Profitability, Earnings Variability, Growth. Updates daily. Uses decile-based z-scores.

**Barra:** Uses a hierarchical factor structure with industry factors nested within sectors. Includes estimation universe filtering. Updates vary by model (USE4 = US equity, GEM3 = global).

**Axioma:** Offers both fundamental and statistical factor models. Allows custom factor definitions. Provides short-horizon and medium-horizon risk models.

**Bloomberg Risk:** Integrated with Bloomberg terminal. Factors aligned with Bloomberg's equity screening metrics. Convenient for shops already in the Bloomberg ecosystem.

When working with a user, identify their provider early. The analytics are the same; only the factor names and data format change.
