# Memory Quality Guide

What makes a good Wags memory vs a generic one. Specificity benchmarks, examples, trigger phrase design, and structural guidelines.

## Specificity Benchmarks

A good memory should meet all three criteria:

1. **Uses exact terminology** — not paraphrases. If the user says "TWR against SOD NAV," the memory says "TWR against SOD NAV," not "time-based returns."
2. **Includes edge cases** — if the user mentions exceptions or conditions, capture them. "We use TWR except for ad hoc position snapshots" is much better than "we use TWR."
3. **Precise enough for Claude to apply without ambiguity** — another instance of Claude reading this memory should be able to act on it immediately, without needing to ask clarifying questions.

## Good vs Bad Encodings

### Example 1: Return Methodology

**Bad:** "The user's fund calculates returns daily."
- Too vague. Which return methodology? What's the denominator? Daily means what exactly?

**Good:** "Fund returns use time-weighted methodology: geometric compounding of daily portfolio returns where daily_return = daily_pnl / sod_nav. Simple returns (PnL / avg invested cost) are used for ad hoc position-level snapshots only. Annualization uses 252 trading days."
- Specific methodology, exact formula, exception noted, annualization convention included.

### Example 2: Model Structure

**Bad:** "The user has a DCF model with several sections."
- "Several sections" is useless. What sections? What's the structure?

**Good:** "DCF models follow a 6-block structure: (1) Cap Table — share count with dilution from options and RSUs, (2) Revenue Build — product-level revenue with units × ASP, (3) Cost Structure — COGS by product + operating expenses by function, (4) EBITDA Bridge — revenue through EBITDA with explicit margin drivers, (5) FCF Waterfall — EBITDA through unlevered FCF including working capital and capex, (6) Valuation Summary — DCF (WACC 9-11%, terminal growth 2-3%) and trading comps (EV/EBITDA and P/E). Key output: price target in Valuation block row 18."
- Every block named and described. Key assumptions captured. Output location specified.

### Example 3: Naming Convention

**Bad:** "The user has a naming convention for sectors."
- What convention?

**Good:** "Sectors follow GICS Level 1 naming with these overrides: 'TMT' replaces 'Information Technology' + 'Communication Services' combined, 'Financials' excludes REITs (which are tracked separately as 'Real Estate'), 'Consumer' combines 'Consumer Discretionary' and 'Consumer Staples' with a sub-tag for Discretionary vs Staples."
- Exact mapping from standard to custom, with all exceptions.

### Example 4: Workflow

**Bad:** "The user wants a weekly report."
- What's in the report? When does it run? What data does it use?

**Good:** "Weekly performance report delivered every Friday by 4pm: (1) Fund-level TWR for the week with benchmark overlay, (2) Top 5 and bottom 5 contributors by PnL, (3) Sector exposure changes WoW, (4) Batting stats for any round-trips closed this week, (5) Factor exposure heatmap for the week. Data source: positions file uploaded Monday and updated daily. Output: single-page report with 5 visualizations per the hedge-fund-viz report layout conventions."
- Schedule, content, data source, output format — all specified.

## When to Use Reference Files

The SKILL.md body of a memory should be under 3,000 words (ideally 1,500-2,000). If the knowledge exceeds this:

**Move to references/ when:**
- Detailed lookup tables (e.g., complete mapping of custom sector classifications)
- Extended examples or sample data
- Step-by-step procedures with many sub-steps
- Historical context or rationale that supports the memory but isn't needed every time

**Keep in SKILL.md body when:**
- Core definitions and rules
- Key formulas and calculations
- Decision criteria (when to use X vs Y)
- Primary trigger context

## Trigger Phrase Design

Trigger phrases determine when Claude loads the memory. Good trigger phrases are:

- **Specific enough** to trigger only when relevant (not on every financial conversation)
- **Natural enough** that the user doesn't have to remember magic words
- **Comprehensive enough** to catch variations of the same intent

**Example for a DCF model structure memory:**
```
"my DCF model", "our DCF structure", "DCF template", "parse my model",
"model structure", "6-block model", "cap table block", "revenue build block",
"EBITDA bridge", "FCF waterfall", "valuation summary"
```

The first few are high-level triggers; the later ones are block-specific triggers that should also load this memory.

**Anti-pattern:** Don't use triggers that are too broad. "model" alone would trigger on every mention of any model. "DCF model" or "my model structure" is better.

## Structural Guidelines

### For Skill-Type Memories

Structure the SKILL.md like any other Wags skill:
- YAML frontmatter with name, description (third-person with trigger phrases), version
- Body organized by concept
- References for detailed content

### For Command-Type Memories

The command should:
- Have a clear, short slash command name
- Include a description for `/help`
- Specify required and optional arguments
- Reference relevant Wags skills for domain validation

### For Agent/Hook-Type Memories

The agent or hook should:
- Define the triggering condition clearly
- Specify the validation or check to perform
- Define the action on success (approve/proceed) and failure (block/warn/ask user)
- Reference the specific domain rule being enforced

## Quality Checklist

Before finalizing any memory encoding, verify:

- [ ] Uses the user's exact terminology (not paraphrased)
- [ ] Includes all edge cases and exceptions mentioned
- [ ] Specific enough for Claude to apply without additional questions
- [ ] Domain-validated against the relevant Wags skill
- [ ] Trigger phrases cover natural variations of the user's intent
- [ ] Body is under 3,000 words with overflow in references/
- [ ] Name and description follow plugin conventions
