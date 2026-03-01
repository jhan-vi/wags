# Model Parsing Guide

Step-by-step methodology for analyzing equity research model files. Covers all three model archetypes (EPS, three-statement, SOTP) with archetype-specific guidance.

## The 10-Step Parsing Process

### Step 1: File Reconnaissance

Open the file and survey the landscape before diving into details:
- How many sheets/tabs are there? List their names.
- What is the overall size (rows × columns per sheet)?
- Is there a table of contents or summary sheet?
- What file format? (.xlsx, .xlsm with macros, .csv)

### Step 2: Identify the Time Axis

Scan the top rows of the primary sheet for the time axis:
- Look for year headers (FY2022, FY2023E, FY2024E) or quarter headers (Q1'24, Q2'24)
- Distinguish historical (actual) vs forecast (estimated) periods — look for "A" vs "E" suffixes, or a visual divider
- Note the forecast horizon: how far out does the model project?
- Check for quarterly-to-annual transitions: some models have quarterly detail for near-term and annual for out-years

### Step 3: Detect Header Rows vs Data Rows

Headers typically have:
- Bold or underlined formatting
- Text in the first column, empty cells or structural labels in data columns
- Spacing or borders above/below (visual separators)

Data rows have:
- Numeric values in the data columns
- Consistent formatting across the row
- Indentation indicating hierarchy (sub-line items indented under headers)

### Step 4: Map Color Coding

Industry-standard color conventions (check if the model follows them):
- **Blue font** = hardcoded input (manually entered assumption)
- **Black font** = formula (calculated from other cells)
- **Green font** = cross-sheet link (pulls data from another tab)

If the model doesn't follow standard colors, note the actual convention used.

### Step 5: Identify Blocks

A block is a contiguous section of the model with a common analytical purpose. Scan for:
- Major section headers (Revenue, Cost of Goods Sold, Operating Expenses, etc.)
- Subtotal rows (Gross Profit, EBIT, Net Income — these mark block boundaries)
- Visual separators (blank rows, heavy borders, background shading)
- Sheet boundaries (different blocks on different tabs)

Map each block to one of the 10 universal blocks or the 3 common-but-not-universal blocks.

### Step 6: Classify the Model Archetype

Based on which blocks are present:
- **EPS / Single-Sheet:** Only revenue build + simplified P&L down to EPS. No balance sheet, no cash flow. Usually one sheet.
- **Three-Statement Integrated:** Revenue build + P&L + balance sheet + cash flow, all linked. Working capital, debt schedule, PP&E schedule present. Multiple sheets.
- **SOTP:** Multiple segment valuations with a summary that sums to enterprise value. Each segment may have its own mini-model. Look for a consolidation or summary sheet.

### Step 7: Trace the Revenue Build

Revenue is the most sector-specific block. Identify:
- What is the revenue driver structure? (units × price, subscribers × ARPU, stores × rev/store, etc.)
- How many segments or product lines?
- What are the key growth assumptions?
- Map to a sector pattern from the revenue build table in SKILL.md

### Step 8: Identify Key Outputs

Find the primary output cells — these are what the analyst is solving for:
- EPS (most common: last row of P&L section)
- Price target (in the valuation section)
- Fair value range (often in a sensitivity table)
- Key multiples: P/E, EV/EBITDA, EV/Revenue

### Step 9: Map Formula Dependencies

For key outputs, trace backwards to understand the chain:
- Price target ← valuation methodology ← financial projections ← revenue assumptions
- Identify the "lever" assumptions that most affect the output
- These are the inputs to focus on for scenario analysis

### Step 10: Present the Structure Map

Propose the block map to the user in a clear format:

```
Model: [filename]
Archetype: Three-Statement Integrated
Sheets: Revenue | P&L | Balance Sheet | Cash Flow | Valuation | Assumptions

Block Map:
- Revenue Build (Revenue tab, rows 1-25): SaaS model — ARR × growth + expansion - churn
- Income Statement (P&L tab, rows 1-40): Full P&L with quarterly detail through FY2025
- Balance Sheet (BS tab, rows 1-35): Standard BS with working capital detail
- Cash Flow (CF tab, rows 1-30): Three-section cash flow
- Valuation (Valuation tab, rows 1-20): DCF + comps-based price target
- Assumptions (Assumptions tab): Centralized driver page, blue-font inputs

Key Outputs: EPS in P&L row 38, Price Target in Valuation row 18
Forecast Horizon: Q1'24 through FY2028
```

Wait for user confirmation before proceeding with any operations.

## Handling Ambiguous Sections

Decision tree for "Is this a separate block or a sub-section?"

- Does it have its own header row? → Likely a separate block
- Could it stand alone analytically? → Separate block
- Is it indented under another block's header? → Sub-section
- Does it feed into one specific other block? → Sub-section of the block it feeds
- Is it on its own sheet? → Separate block

When uncertain, propose both interpretations and let the user decide.

## Archetype-Specific Parsing Notes

**EPS models:** Often very compact (50-100 rows on one sheet). Revenue at top, margins applied, straight to EPS. No balance sheet means no working capital or debt schedule. Parsing is fast but less rich.

**Three-statement models:** The balance sheet must balance (assets = liabilities + equity). If it doesn't, there's a modeling error — flag it. Trace the cash flow statement to verify it ties to the balance sheet cash line.

**SOTP models:** Look for the summary/consolidation sheet first. Then parse each segment's mini-model separately. The key is understanding how segment values roll up to enterprise value, including any holding company adjustments, net debt, or minority interest adjustments.

## Common Excel Patterns

- **Merged cells:** Often used for headers spanning multiple columns. Can break programmatic parsing — identify and handle.
- **Named ranges:** Some models use Excel named ranges for key assumptions. Check the name manager for a map of important cells.
- **Macros (.xlsm):** Macro-enabled models may have scenario toggles or data refresh buttons. Note their presence but do not execute them.
- **Data validation dropdowns:** Used for scenario selection (Base/Bull/Bear). Identify which cells have dropdowns and what options are available.
- **Hidden rows/columns:** Check for hidden content — models sometimes hide detailed calculations or older forecast periods.
