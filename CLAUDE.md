# Wags — Developer Reference

## Repository Overview

**Wags** is a free, open-source Claude plugin that brings deep domain expertise to fundamental hedge fund professionals — research analysts, data scientists, and risk managers. It does the actual work (portfolio analytics, risk decomposition, research model parsing) rather than explaining how to do it.

### Repository Structure

```
wags/
├── .claude-plugin/          # Claude plugin definition (commands + skills)
│   ├── commands/            # Slash commands (/wags, /wags-remember, /wags-whats-new)
│   ├── skills/              # Six domain skill definitions
│   └── CONNECTORS.md        # Tool integration reference
├── app/                     # Next.js App Router (landing page)
├── components/              # React UI components (shadcn/ui)
├── config/                  # App configuration
├── lib/                     # Utility libraries
├── styles/                  # CSS
└── public/                  # Static assets
```

### Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| UI | React 19 + shadcn/ui (Radix UI) |
| Styling | Tailwind CSS 4 |
| Types | TypeScript 5.9 (strict mode) |
| Linting | ESLint (Next.js + unused-imports + simple-import-sort) |
| Formatting | Prettier + tailwindcss plugin |
| Container | Docker (Node 20-Alpine, multi-stage, standalone output) |

**License:** MIT

---

## Plugin Commands

Commands live in `.claude-plugin/commands/`. Install by dropping the `.claude-plugin/` folder into your Claude project.

| Command | File | Description |
|---|---|---|
| `/wags` | `commands/wags.md` | Main entry point. Routes your request to the right skill — portfolio analysis, risk, research models, or visualization. |
| `/wags-remember` | `commands/wags-remember.md` | Teaches Wags firm-specific knowledge (tickers, terminology, portfolio naming conventions). Encodes it as a persistent memory component. |
| `/wags-whats-new` | `commands/wags-whats-new.md` | Discovers AI tools, Claude plugins, and relevant developments for hedge fund workflows. Uses a three-layer search architecture. |

### Routing Logic (`/wags`)

`/wags` reads your request and delegates to the appropriate skill:

- Portfolio performance, returns, PnL, exposure, batting stats → `portfolio-analytics`
- Factor exposure, risk decomposition, systematic/idiosyncratic → `risk-analytics`
- Research models, DCF, model parsing, EPS build → `research-models`
- Charts, visualizations, reports → `hedge-fund-viz`
- Memory encoding → `wags-memory`
- Plugin/tool discovery → `/wags-whats-new` (re-routes)

---

## Plugin Skills

Skills live in `.claude-plugin/skills/`. Each has a `SKILL.md` (domain knowledge + execution rules) and a `references/` subdirectory with supporting methodology documents.

### `portfolio-analytics`
**Path:** `.claude-plugin/skills/portfolio-analytics/`

Handles returns, PnL, and performance analytics.

- Stock vs. Flow variable distinction (foundational)
- Simple returns and Time-Weighted Returns (TWR)
- PnL aggregation: DTD, WTD, MTD, QTD, YTD, ITD
- Exposure: long, short, gross, net
- Batting stats: hit rate, slugging ratio, win/loss ratio
- Risk-adjusted metrics: Sharpe, Sortino, Information Ratio, Max Drawdown
- Benchmark-relative analytics and Brinson attribution

Reference docs: `returns-methodology.md`, `exposure-methodology.md`, `batting-stats.md`, `benchmark-attribution.md`, `glossary.md`

---

### `risk-analytics`
**Path:** `.claude-plugin/skills/risk-analytics/`

Handles factor risk models and decomposition.

- Factor risk model structure and factor categories
- Factor exposures as z-scores (standardized, mean-zero)
- Systematic vs. Idiosyncratic risk decomposition
- Factor PnL attribution formula
- Factor covariance matrix for portfolio-level risk
- Risk contribution by position
- Provider-agnostic (works with Wolfe QES, Barra, Axioma, Bloomberg Risk)

Reference docs: `factor-risk-methodology.md`, `risk-decomposition.md`, `risk-report-templates.md`

---

### `research-models`
**Path:** `.claude-plugin/skills/research-models/`

Parses and consolidates equity research models.

- 10 universal model blocks (Revenue Build, P&L, Balance Sheet, Cash Flow, etc.)
- Three model archetypes: EPS/Single-Sheet, Three-Statement Integrated, Sum-of-the-Parts (SOTP)
- Sector-specific revenue build patterns (SaaS, Retail, Industrials, Banks, Insurance, etc.)
- Interactive parsing workflow (5 steps)
- Model quality signals and sector-specific triggers

Reference docs: `model-parsing-guide.md`, `common-model-structures.md`, `consolidation-patterns.md`

---

### `hedge-fund-viz`
**Path:** `.claude-plugin/skills/hedge-fund-viz/`

Handles financial visualization and report composition.

- Chart selection decision tree (maps data shape to chart type)
- Financial-question overrides for visualization
- Color semantics for financial data (gains/losses, factor exposures)
- Number formatting conventions for all financial metrics
- Axis conventions (time, returns, PnL, z-scores)
- Multi-chart report composition (4–6 visualizations max)

Reference docs: `chart-patterns.md`, `table-patterns.md`, `report-layouts.md`

---

### `wags-memory`
**Path:** `.claude-plugin/skills/wags-memory/`

Classifies and encodes firm-specific knowledge into reusable Claude components.

- Separates understanding WHAT to remember from creating the component
- Component classification: Skill (~80% of cases), Command, Agent/Hook
- Domain validation and enrichment workflow
- Analysis pipeline: Analyze → Classify → Validate → Propose → Iterate → Hand off
- Delegates file creation to `skill-creator` or `create-cowork-plugin`
- Handles updates to existing memories with clear diffs

Reference docs: `memory-quality-guide.md`

---

### `ai-navigator`
**Path:** `.claude-plugin/skills/ai-navigator/`

Discovers AI tools, plugins, and resources relevant to hedge fund workflows.

Three-layer search architecture:
1. **Live Search** — `search_mcp_registry` + web search
2. **Curated Catalogs** — `plugin-catalog.md`, `x-handles.md`, `newsletters.md`, `open-source-tools.md`
3. **Claude Feature Awareness** — `claude-features.md` capability matrix

Query types handled: open-ended, scoped, exploratory, competitive

Reference docs: `x-handles.md`, `newsletters.md`, `plugin-catalog.md`, `claude-features.md`, `open-source-tools.md`

---

## Claude Code Skills

These skills are available in Claude Code sessions via the `/` command interface.

| Skill | Command | Description |
|---|---|---|
| `simplify` | `/simplify` | Reviews recently changed code for reuse opportunities, quality, and efficiency — then fixes issues found. Run after implementing a feature. |
| `session-start-hook` | `/session-start-hook` | Configures a `SessionStart` hook for Claude Code on the web. Ensures linting and tests run automatically at the start of each session. |

---

## Hooks

### Current State

No hooks are currently configured in this repository. The `.git/hooks/` directory contains only default Git sample files. No `.claude/settings.json` exists.

### Setting Up a SessionStart Hook

Use the `/session-start-hook` Claude Code skill to generate a `SessionStart` hook. This will create or update `.claude/settings.json` to run checks (e.g., `next lint`) automatically when a Claude Code web session starts.

Manual example — add to `.claude/settings.json`:

```json
{
  "hooks": {
    "SessionStart": [
      {
        "matcher": "",
        "hooks": [
          {
            "type": "command",
            "command": "npm run lint"
          }
        ]
      }
    ]
  }
}
```

---

## Connectors

Wags is tool-agnostic. See `.claude-plugin/CONNECTORS.md` for the full list of supported integration categories:

| Category | Example Providers |
|---|---|
| Portfolio System | Enfusion, Geneva, Advent, Bloomberg AIM |
| Risk Model | Wolfe QES, Barra, Axioma, Bloomberg Risk |
| Market Data | Bloomberg, Refinitiv, FactSet, Capital IQ |
| Research Data | Visible Alpha, Consensus Metrix |
| Chat | Slack, Microsoft Teams |

No integrations are required — Wags works with data you paste directly.

---

## Landing Page Development

```bash
# Install dependencies
npm install

# Dev server (Turbopack)
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint
npm run lint
```

### Docker

```bash
# Build image
docker build -t wags .

# Run container
docker run -p 3000:3000 wags
```

The Docker image uses a multi-stage build (deps → builder → runner) on Node 20-Alpine with a non-root `nextjs` user. Next.js telemetry is disabled.
