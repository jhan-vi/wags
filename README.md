# Wags

**Your right-hand man for fundamental hedge fund work.**

Wags is a free Claude plugin that brings deep domain expertise to research analysts, data scientists, and risk managers at fundamental hedge funds. It produces the work — reports, visualizations, insights — not tutorials on how to do it. And it gets smarter the more you use it.

---

## What Wags Does

Three core principles:

1. **Do the work** — Portfolio analytics, risk decomposition, research model parsing. Wags ships output, not explanations.
2. **Learn and remember** — Teach Wags your firm's specific process once. It encodes that knowledge as a persistent skill, command, or agent for every future session.
3. **Cut through the noise** — AI moves fast. Wags curates what actually matters for hedge fund professionals: relevant tools, plugins, Claude features, and workflow improvements.

---

## Plugin Structure

```
.claude-plugin/
├── commands/
│   ├── wags.md              # Main entry point — talk to Wags
│   ├── wags-remember.md     # Teach Wags something to remember
│   └── wags-whats-new.md   # AI + finance discovery
└── skills/
    ├── portfolio-analytics/ # Returns, PnL, exposure, batting stats, attribution
    ├── risk-analytics/      # Factor risk models, decomposition, factor PnL
    ├── research-models/     # Parse and consolidate equity research models
    ├── hedge-fund-viz/      # Financial data visualization and report composition
    ├── wags-memory/         # Adaptive learning — encode firm-specific knowledge
    └── ai-navigator/        # Plugin and tool discovery for hedge fund workflows
```

---

## Commands

| Command | Purpose |
|---------|---------|
| `/wags` | The main interface. Accept any request — Wags routes to the right skill automatically. |
| `/wags-remember` | Teach Wags something to remember: model structures, conventions, workflows, calculation preferences. |
| `/wags-whats-new` | All discovery — find plugins, tools, techniques, and AI developments relevant to your workflow. |

---

## Skills

| Skill | What It Covers |
|-------|----------------|
| `portfolio-analytics` | Returns (simple and TWR), PnL aggregation, exposure metrics, batting stats, Sharpe/Sortino, Brinson attribution |
| `risk-analytics` | Multi-factor risk models, systematic/idiosyncratic decomposition, factor PnL attribution, risk contribution by position |
| `research-models` | Parse, understand, and consolidate equity research models — sector-agnostic, any archetype (EPS, three-statement, SOTP) |
| `hedge-fund-viz` | Chart selection logic, five report composition templates, financial visualization conventions |
| `wags-memory` | Encode firm-specific knowledge as persistent skills, commands, or agents — with domain validation before encoding |
| `ai-navigator` | Three-layer discovery: live search, curated catalogs (X handles, newsletters, plugins), Claude feature awareness |

---

## Installing the Plugin

**Claude Cowork:** Share the `.claude-plugin/` folder in a conversation — Wags appears as a one-click install.

**Claude Desktop / Code:** Copy the plugin to your Claude directory:

```bash
cp -r .claude-plugin ~/.claude/plugins/wags
```

No configuration required. Run `/wags` and tell Wags what you need.

---

## Example Workflows

**Portfolio analysis:**
```
/wags Show me how the portfolio performed this quarter, broken down by sector, with batting stats.
```

**Risk monitoring:**
```
/wags What's my current factor exposure? Highlight anything above 1.5 sigma.
```

**Research models:**
```
/wags Parse this DCF model and map the block structure.
```

**Teaching Wags your process:**
```
/wags-remember My fund uses time-weighted returns against SOD NAV for all performance calculations.
```

**Discovering tools:**
```
/wags-whats-new Are there any Claude plugins for working with Excel models?
```

---

## Data Flexibility

Wags works with whatever data you provide — files, databases, APIs, or clipboard content. No required integrations. See [CONNECTORS.md](.claude-plugin/CONNECTORS.md) for optional integrations with portfolio systems (Enfusion, Geneva, Advent), risk models (Wolfe QES, Barra, Axioma), and market data providers (Bloomberg, FactSet, Refinitiv).

---

## Landing Page

This repository includes the Wags landing page built with Next.js.

### Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it.

**Stack:** Next.js 16 · React 19 · Tailwind CSS 4 · TypeScript · shadcn/ui

---

## License

[MIT](LICENSE.md) — free to use, modify, and distribute.
