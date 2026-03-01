---
name: research-models
description: >
  Provides domain expertise for parsing, understanding, and consolidating equity
  research models. This skill should be used when the user mentions "research model",
  "DCF", "model structure", "parse model", "analyze model", "consolidate models",
  "model template", "revenue model", "earnings model", "financial model",
  "EPS model", "three-statement model", "sum of the parts", "SOTP",
  "valuation model", "comps", "comparable company", "price target", or
  "sensitivity analysis".
version: 0.1.0
---

# Research Models

Sector-agnostic expertise for understanding, parsing, and consolidating equity research models. All content is sourced from universally accepted financial modeling standards (Wall Street Prep, Breaking Into Wall Street, CFI, Macabacus) — not derived from any specific firm's proprietary model structures.

## Block Identification Framework

The core framework for identifying structural blocks within any equity research model.

### Universal Model Blocks

Present in virtually all equity research models:

1. **Revenue Build** — Top-line forecast. Structure varies significantly by sector (see sector-specific patterns below). Typically the most customized section of any model.
2. **Income Statement (P&L)** — Revenue through net income. Standard flow: Revenue → COGS → Gross Profit → OpEx (R&D, SG&A) → EBIT → Interest/Tax → Net Income → EPS.
3. **Balance Sheet** — Assets, liabilities, equity at each forecast period. Links to working capital, debt, and PP&E schedules.
4. **Cash Flow Statement** — Operating, investing, financing cash flows. Derived from P&L and balance sheet changes. Critical for DCF valuation.
5. **Working Capital Schedule** — AR, AP, inventory. Drives cash conversion cycle and operating cash flow adjustments.
6. **Debt Schedule** — Outstanding tranches, interest rates, maturity dates, mandatory amortization. Feeds interest expense to P&L and debt balances to balance sheet.
7. **PP&E & Depreciation Schedule** — Capex projections, useful life assumptions, depreciation methods. Links to balance sheet and cash flow.
8. **Valuation** — One or more of: DCF (discounted cash flow), Comparable Company Analysis (trading multiples), Sum-of-the-Parts. Outputs price target or fair value range.
9. **Scenarios & Sensitivity Analysis** — Base/bull/bear cases or sensitivity tables showing output (EPS, price target, IRR) across ranges of key assumptions.
10. **Assumptions & Drivers** — Centralized section with all key inputs: growth rates, margins, tax rate, discount rate, terminal multiple. Often color-coded blue (industry convention for hardcoded inputs).

### Common But Not Universal Blocks

- **Consensus Comparison** — Street consensus estimates alongside model estimates for benchmarking. Implementation varies (dual rows, side-by-side columns, variance analysis).
- **Supporting Analysis** — Supplementary sheets (market sizing, competitive landscape, survey data). Structure is highly firm- and sector-specific.
- **Share Count & Dilution** — Detailed share count with options, RSUs, convertibles. More prominent in growth equity and pre-profitability models.

### Model Architecture Archetypes

Three core types recognized by industry:

| Archetype | Structure | Best For |
|-----------|-----------|----------|
| **EPS / Single-Sheet** | Simplified P&L down to EPS on one sheet. No balance sheet or cash flow. | Quick earnings estimates, screening, idea generation |
| **Three-Statement Integrated** | Full P&L, balance sheet, and cash flow dynamically linked. Changes cascade through all statements. | Comprehensive equity research, detailed valuation, credit analysis |
| **Sum-of-the-Parts (SOTP)** | Values each business segment separately, sums to total enterprise value. | Conglomerates, multi-segment companies, holding companies |

### Time Axis Structure

Universal across all models:
- **Historical Period:** 3-5 years of actual financials
- **Near-term Forecast:** Quarterly detail (1-2 years out)
- **Medium-term Forecast:** Annual detail (3-5 years out)
- **Long-term / Terminal:** Steady-state assumptions or perpetuity growth

## Sector-Specific Revenue Build Patterns

Revenue forecasting is the most sector-dependent part of any model:

| Sector | Revenue Build Approach | Key Metrics |
|--------|----------------------|-------------|
| SaaS / Software | Customer cohorts × ARPU × (1 - churn) + expansion | ARR, MRR, net dollar retention, CAC, LTV |
| Consumer / Retail | Existing stores × rev/store × (1 + comp growth) + new stores | Same-store sales, traffic, avg transaction |
| Industrials | Units produced × ASP × product mix | Capacity utilization, backlog, book-to-bill |
| Banks | Loan volume × NIM + fee income by product | NII, NIM, loan growth, provision for losses |
| Insurance | Premiums by line × loss ratio + investment income | Combined ratio, loss ratio, expense ratio |
| REITs | Rental income (occupancy × rent/sq ft) by property | NOI, cap rate, occupancy |
| Energy | Production volume × realized price + hedging | Boe/d, realized price, finding costs |
| Pharma / Healthcare | Units × price by product/geography; pipeline: risk-adjusted NPV | Market share, price growth, patent dates |
| Telecom | Subscriber base × ARPU by segment | Net adds, churn rate, ARPU trends |
| Media / Entertainment | Subscription + advertising - content costs | Subscriber count, ad ARPU, content spend |

## Model Interaction Patterns

When a user provides a research model, perform these operations:

- **Parse & Understand** — Read the file, identify blocks, infer time axis, map the revenue build to a sector archetype. Present inferred structure for confirmation.
- **Update with New Data** — Given new inputs (earnings, guidance, prices), update assumptions and show impact on outputs.
- **Run Scenarios** — Generate bull/bear/base by adjusting key drivers. Present sensitivity tables.
- **Extract Key Metrics** — Pull outputs (revenue, EBITDA, EPS, price target, ratios) for reporting or comparison.
- **Compare Across Models** — Normalize and compare common metrics across multiple models.
- **Generate Summary Reports** — Produce summaries, comparison tables, or visual reports. Leverage `hedge-fund-viz` for visualization.

### Interactive Parsing Workflow

1. Read the file and identify structural patterns (headers, data rows, formulas vs hardcoded values, color coding)
2. Propose a block map: "I see a Revenue Build (rows 1-15), P&L (rows 16-30), and Valuation (rows 31-45). Does this look right?"
3. User confirms or corrects
4. Iterate until the structure is accurately mapped
5. Once mapped, perform any operation above

## Model Quality Signals

Universally recognized indicators of model quality:

- **Color coding adherence** — Blue for inputs, black for formulas, green for cross-sheet links
- **Assumption documentation** — Key drivers labeled with supporting rationale
- **Consensus benchmarking** — Model estimates compared against street consensus
- **Audit trail clarity** — Clear separation between inputs, calculations, outputs; no hardcoded numbers inside formulas
- **Scenario coverage** — Bull/bear/base cases or sensitivity tables present

## Events & Triggers by Sector

Events that trigger significant changes in asset price (called "catalysts" in standard finance vocabulary):

| Sector | Key Events / Triggers |
|--------|----------------------|
| All sectors | Earnings releases, management guidance, M&A, management changes |
| Pharma | Regulatory approvals, clinical data readouts, patent expirations |
| Tech | Product launches, customer wins/losses, platform migrations |
| Energy | Commodity price movements, production reports, regulatory permits |
| Financials | Interest rate decisions, credit quality trends, capital returns |
| Consumer | Holiday sales, store openings/closures, brand launches, comp trends |
| REITs | Major lease events, occupancy changes, cap rate shifts |

## References

- `references/model-parsing-guide.md` — Step-by-step methodology for analyzing model files. 10-step parsing process, archetype-specific guidance, handling of Excel patterns.
- `references/common-model-structures.md` — Reference library of model structures across sectors and strategies. Block layouts and key metrics by sector.
- `references/consolidation-patterns.md` — Patterns for combining multiple models into unified reports. Normalization, grouping, and cross-model comparison.
