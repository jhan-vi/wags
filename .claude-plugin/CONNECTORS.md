# Connectors

## How tool references work

Wags is tool-agnostic by design — it works with whatever data the user provides. Plugin files use `~~category` as a placeholder for whatever tool the user connects in that category. For example, `~~portfolio system` might mean Enfusion, Geneva, Advent, or any portfolio management system.

Plugins are tool-agnostic — they describe workflows in terms of categories rather than specific products.

## Connectors for this plugin

| Category | Placeholder | Options |
|----------|-------------|---------|
| Portfolio System | `~~portfolio system` | Enfusion, Geneva, Advent, Bloomberg AIM |
| Risk Model | `~~risk model` | Wolfe QES, Barra, Axioma, Bloomberg Risk |
| Market Data | `~~market data` | Bloomberg, Refinitiv, FactSet, Capital IQ |
| Research Data | `~~research data` | Visible Alpha, Consensus Metrix |
| Chat | `~~chat` | Slack, Microsoft Teams |
