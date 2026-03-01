---
name: wags-memory
description: >
  Handles Wags' adaptive learning system — understanding, validating, and encoding
  firm-specific knowledge into persistent components. This skill should be used
  when the user mentions "remember", "save this", "learn this", "my process",
  "my model structure", "my convention", "how we do things", "update what you know",
  "forget this", or "what do you know about my".
version: 0.1.0
---

# Wags Memory

The adaptive learning system that makes Wags get smarter over time. Two responsibilities with a hard separation: (1) Understanding and validating WHAT to remember (Wags' job), and (2) Creating the component file (delegated to Anthropic's tools).

## Responsibility 1: What to Remember

### Component-Type Classification

Analyze what the user wants to remember and classify the right component type:

**Skill (~80% of cases):** The knowledge is ABOUT something — structure, definitions, conventions, preferences.
- "My DCF models have 6 blocks."
- "When I say position block, I mean the grouping of long and short positions within a sector."
- "We use TWR for reporting."
- "Our revenue models for SaaS companies use the ARR bridge framework."

**Command:** The knowledge is a REPEATABLE ACTION with a trigger — a workflow the user wants to invoke by name.
- "Every Friday generate a weekly performance summary."
- "When I say /risk-check, run these steps."
- "Create a command that pulls my factor exposures and highlights anything above 1.5 sigma."

**Agent or Hook:** The knowledge is a BEHAVIORAL GUARDRAIL or autonomous check — something that should happen without being asked.
- "Always validate that returns don't sum stock variables across time."
- "Before presenting batting stats, confirm the round-trip identification method."
- "Whenever I share a model, check if the balance sheet balances."

Infer the type from what the user says. Propose it with a one-sentence explanation. Let the user override.

### Domain Validation and Enrichment

Before encoding any memory, load the relevant domain skills to validate terminology and enrich the encoding. This is the mechanism that makes memories created by Wags financially literate by construction.

**Routing:**
- Touches portfolio performance, returns, PnL, exposure, batting stats → load `portfolio-analytics`
- Touches factor exposure, risk decomposition, systematic/idiosyncratic risk → load `risk-analytics`
- Touches model structures, DCF, research templates → load `research-models`
- Touches visualization preferences or report formats → load `hedge-fund-viz`

**What enrichment looks like:**

User says: "Remember that my fund calculates returns using time-weighted methodology with daily compounding against SOD NAV."

Generic memory would encode: "The user calculates returns daily."

Wags enrichment: Load `portfolio-analytics`, validate the terminology (TWR, SOD NAV, geometric compounding — all correct), and encode: "Time-weighted returns via geometric compounding of daily portfolio returns (daily_pnl / sod_nav). Simple returns (PnL / avg invested cost) used only for ad hoc position-level snapshots."

Follow-up question: "You said TWR — should I also note that you use simple returns for quick snapshots, or is TWR your universal standard?"

### Structured Analysis Workflow

1. **Analyze** — Parse what the user wants to remember. Identify the core knowledge, the context, and the intended use.
2. **Classify** — Propose the component type (skill, command, or agent) with a one-sentence rationale.
3. **Validate** — Load relevant domain skills. Check terminology, flag ambiguities, and identify enrichment opportunities.
4. **Propose** — Present the enriched encoding back to the user: "Here's what I understand. Does this look right?"
5. **Iterate** — If the user corrects or adds detail, update the encoding and re-present.
6. **Hand off** — Once confirmed, delegate to Responsibility 2 for file creation.

## Responsibility 2: Creating the Component

This is explicitly NOT Wags' job to implement. Delegate actual file creation to the `skill-creator` or `create-cowork-plugin` skill at runtime. Provide them with:

- The validated, enriched knowledge content
- The component type (skill, command, or agent/hook)
- A clear name and description with trigger phrases
- The target context (what future conversations should load this memory)

This separation is critical: as Anthropic improves how skills are structured, how frontmatter works, or how plugins are packaged, Wags automatically inherits those improvements.

## Delivery and Installation

After the component is created, deliver with environment-specific instructions:

- **Cowork:** Deliver a `.plugin` file directly in chat — one click to install.
- **Claude Code:** Write directly to `.claude/skills/` if the user grants access, or provide a terminal command.
- **Claude Desktop:** Provide the file and exact path: "Save this to `~/.claude/skills/your-memory-name/SKILL.md`"

Confirm installation worked: "Try mentioning your DCF model structure in your next message. I should recall it immediately."

## Handling Updates

When the user wants to update an existing memory:
1. Reference the existing knowledge: "Currently I know that your DCF models have 6 blocks: [list]. What's changing?"
2. Show the diff: "I'm updating block 4 from 'EBITDA Bridge' to 'EBITDA Bridge with M&A adjustments.' Everything else stays the same."
3. Create an updated version of the component
4. Provide replacement instructions

## References

- `references/memory-quality-guide.md` — What makes a good memory vs a generic one. Specificity benchmarks, examples of good vs bad encodings, when to use reference files, and trigger phrase design.
