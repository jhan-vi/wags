# Plugin & Connector Catalog

Directory of Claude plugins, MCP connectors, and built-in capabilities relevant to hedge fund workflows.

*Last updated: February 2026. Maintained by Hedgineer.*

## Market Data & Research

### S&P Global (MCP Connector)
**Check `search_mcp_registry` for availability**
- **Tools:** 18+ tools covering company financials, credit ratings, market intelligence, and index data
- **Capabilities:** Company screening, financial statement retrieval, credit analytics, ESG scores, index constituents
- **Relevant for:** Fundamental research, credit analysis, index-aware portfolio construction

### FactSet (MCP Connector)
**Check `search_mcp_registry` for availability**
- **Tools:** 12+ tools for financial data, analytics, and research
- **Capabilities:** Company fundamentals, estimates, ownership data, portfolio analytics, quantitative research
- **Relevant for:** Equity research, consensus estimates, ownership analysis

### LSEG / Refinitiv (MCP Connector)
**Check `search_mcp_registry` for availability**
- **Tools:** 20+ tools covering market data, news, and analytics
- **Capabilities:** Real-time and historical market data, news feeds, economic data, ESG metrics
- **Relevant for:** Market data workflows, news monitoring, economic research

### Daloopa (MCP Connector)
**Check `search_mcp_registry` for availability**
- **Tools:** 3 tools for financial model data
- **Capabilities:** Pre-built financial models, standardized KPI extraction, historical data for public companies
- **Relevant for:** Research model construction, KPI tracking, financial data standardization

### Bigdata.com (MCP Connector)
**Check `search_mcp_registry` for availability**
- **Tools:** 4 tools for alternative data and analytics
- **Capabilities:** Web traffic data, app usage metrics, alternative data signals
- **Relevant for:** Alternative data research, consumer trend analysis

### Bloomberg
**No MCP connector currently available.** Data can be exported from Bloomberg Terminal to CSV or Excel for analysis with Wags.

### Financial Data APIs (Open Source)
See `open-source-tools.md` for yfinance, SEC EDGAR, and FRED — free programmatic access to market data, SEC filings, and economic data.

## Data Platforms & Warehouses

### Databricks (MCP Connector)
**Check `search_mcp_registry` for availability**
- **Tools:** Dynamic tool generation based on workspace configuration
- **Capabilities:** SQL queries, notebook execution, job management, table access, Unity Catalog integration
- **Relevant for:** Teams running analytics or data pipelines on Databricks

### Snowflake (MCP Connector)
**Check `search_mcp_registry` for availability**
- **Tools:** Query execution and data access tools
- **Capabilities:** SQL queries against Snowflake warehouses, data retrieval, schema exploration
- **Relevant for:** Teams using Snowflake as their data warehouse

### Google BigQuery (MCP Connector)
**Check `search_mcp_registry` for availability**
- **Tools:** 5 tools for query and data management
- **Capabilities:** SQL queries, dataset listing, table management, query result export
- **Relevant for:** Teams using BigQuery for analytics

### MotherDuck (MCP Connector)
**Check `search_mcp_registry` for availability**
- **Tools:** 7 tools for serverless analytics
- **Capabilities:** DuckDB-based SQL queries, data import, local and cloud data access
- **Relevant for:** Lightweight analytics, local data exploration, prototyping

### CData Connect AI (MCP Connector)
**Check `search_mcp_registry` for availability**
- **Tools:** Connects to 350+ data sources through a unified interface
- **Capabilities:** SQL access to SaaS platforms, databases, APIs, and flat files through a single connector
- **Relevant for:** Teams needing access to multiple data sources without individual connectors

## Data Analysis & Processing

### Excel / Spreadsheet Tools
**Built-in Claude capability** — Claude can read, write, and manipulate Excel files natively in Cowork and Claude Code.
- **Capabilities:** Formulas, formatting, pivot-like analysis, chart generation, multi-sheet operations
- **Relevant for:** Research models, financial data, reports in Excel format

### PDF Processing
**Built-in Claude capability** — Claude can read, extract, and create PDFs.
- **Capabilities:** Text extraction, table parsing, form filling, document creation
- **Relevant for:** Research reports, regulatory filings, compliance documents

## Communication & Collaboration

### Slack (MCP Connector)
**Available via `search_mcp_registry`**
- **Tools:** 11+ tools for messaging and search
- **Capabilities:** Read channels, search messages, send messages, read threads, user lookup
- **Relevant for:** Teams using Slack for research sharing, trade ideas, or market commentary

### Microsoft Outlook / M365
**No MCP connector currently available.** Check `search_mcp_registry` periodically for updates.

### Microsoft Teams
**No MCP connector currently available.** Check `search_mcp_registry` periodically for updates.

## Project Management

### Linear (MCP Connector)
**Available via `search_mcp_registry`**
- **Tools:** Issue creation and management, project tracking, sprint management
- **Capabilities:** Create and update issues, track projects, manage cycles, search across workspace
- **Relevant for:** Technology and operations teams managing projects

### Jira / Confluence (MCP Connector)
**Check `search_mcp_registry` for availability**
- **Tools:** 31+ tools across both platforms
- **Capabilities:** Issue management, sprint tracking, page creation, content search, space management
- **Relevant for:** Teams using Atlassian products for project management and documentation

### ClickUp (MCP Connector)
**Check `search_mcp_registry` for availability**
- **Tools:** 35+ tools for task and project management
- **Capabilities:** Task creation, list management, custom fields, time tracking, goal tracking
- **Relevant for:** Teams using ClickUp for workflow management

### Monday.com (MCP Connector)
**Check `search_mcp_registry` for availability**
- **Tools:** 20+ tools for work management
- **Capabilities:** Board management, item creation, status updates, automations
- **Relevant for:** Teams using Monday.com for operations or project tracking

## Document & Knowledge Management

### Box (MCP Connector)
**Check `search_mcp_registry` for availability**
- **Tools:** 20+ tools for file and content management
- **Capabilities:** File search, upload, download, folder management, metadata, collaboration
- **Relevant for:** Firms using Box for secure document storage and sharing

### Google Drive (MCP Connector)
**Check `search_mcp_registry` for availability**
- **Capabilities:** Read and search documents, integrate with team knowledge bases
- **Relevant for:** Firms using Google Workspace for document storage

### Notion (MCP Connector)
**Check `search_mcp_registry` for availability**
- **Tools:** 13+ tools for content and database management
- **Capabilities:** Read and search knowledge bases, create pages, query databases
- **Relevant for:** Firms using Notion for research notes or knowledge management

### Dropbox
**No MCP connector currently available.** Check `search_mcp_registry` periodically for updates.

## Automation & Integration

### Zapier (MCP Connector)
**Check `search_mcp_registry` for availability**
- **Capabilities:** Connect to thousands of apps through Zapier's automation platform
- **Relevant for:** Building custom workflows across tools without engineering resources

### Plaid (MCP Connector)
**Check `search_mcp_registry` for availability**
- **Tools:** 4 tools for financial account connectivity
- **Capabilities:** Account linking, transaction retrieval, balance checking
- **Relevant for:** Operations teams needing programmatic access to banking data

### Airwallex (MCP Connector)
**Check `search_mcp_registry` for availability**
- **Tools:** 12+ tools for payments and treasury
- **Capabilities:** Payment initiation, FX rates, account management, transaction tracking
- **Relevant for:** Treasury and operations teams managing cross-border payments

## CRM

### Salesforce
**No MCP connector currently available.** Check `search_mcp_registry` periodically for updates.

### Close CRM (MCP Connector)
**Check `search_mcp_registry` for availability**
- **Capabilities:** Lead management, activity tracking, pipeline management
- **Relevant for:** Business development and investor relations teams

## How to Evaluate a New Plugin

When the user asks about a plugin or connector not in this catalog:

1. Search `search_mcp_registry` for the plugin or MCP connector
2. If found: check what tools it exposes, assess relevance to the user's workflow
3. If not found: web search for the plugin, assess its capabilities
4. Present a factual assessment: what it does, what it covers, and whether the user's workflow would benefit

Always supplement this catalog with a live `search_mcp_registry` call for the latest availability.

---

**Update process:** This catalog is updated by Hedgineer when significant new plugins or connectors become available. For real-time availability, always run `search_mcp_registry`.
