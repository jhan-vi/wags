# Open-Source Tools for Hedge Fund Workflows

Curated list of open-source projects useful for hedge fund professionals, organized by category.

*Last updated: February 2026. Maintained by Hedgineer.*

## Portfolio Analytics

### pyfolio
**What it does:** Portfolio and risk analytics library. Generates tear sheets with returns analysis, position analytics, and risk metrics.
**Install:** `pip install pyfolio-reloaded`
**Quick start:** `import pyfolio as pf; pf.create_returns_tear_sheet(returns)`
**Strengths:** Comprehensive tear sheet generation, well-tested return analytics, good for backtesting evaluation.
**Gaps:** Maintenance activity has slowed. Some dependencies may require version pinning on newer Python versions.
**When to use vs Wags:** Use pyfolio for programmatic batch analysis in Python scripts. Use Wags for interactive, conversational analysis with visualization.

### empyrical
**What it does:** Common financial risk and performance metrics. Extracted from Zipline/pyfolio for standalone use.
**Install:** `pip install empyrical`
**Quick start:** `from empyrical import sharpe_ratio; sr = sharpe_ratio(returns)`
**Strengths:** Clean API for individual metrics (Sharpe, Sortino, max drawdown, etc.). Lightweight.
**Gaps:** Metrics only — no visualization, no portfolio-level analytics.
**When to use vs Wags:** Use empyrical inside Python pipelines. Wags handles the same calculations conversationally with domain context.

### QuantLib
**What it does:** Comprehensive quantitative finance library. Pricing models, yield curves, derivatives valuation.
**Install:** `pip install QuantLib`
**Strengths:** Industry-standard pricing models, extensive fixed income and derivatives support.
**Gaps:** Steep learning curve, C++ bindings require careful setup, documentation is comprehensive but technical.
**When to use vs Wags:** Use QuantLib for derivatives pricing and fixed income analytics. Wags focuses on equity portfolio analytics and research models.

## Market Data

### yfinance
**What it does:** Download market data from Yahoo Finance. Historical prices, fundamentals, options chains.
**Install:** `pip install yfinance`
**Quick start:** `import yfinance as yf; msft = yf.Ticker("MSFT"); hist = msft.history(period="1y")`
**Strengths:** Free, easy API, covers most global equities. Good for prototyping and backtesting.
**Gaps:** Delayed data (not real-time), API may change without notice, best suited for prototyping and supplementary analysis.
**When to use:** Quick data pulls for analysis, backtesting, or when Bloomberg export isn't available.

### SEC EDGAR
**What it does:** Access SEC filings (10-K, 10-Q, 8-K, proxy statements, insider transactions).
**Install:** `pip install sec-edgar-downloader` or use the EDGAR full-text search API directly
**Quick start:** Various libraries available — `sec-edgar-downloader`, `edgartools`, `sec-api`
**Strengths:** Authoritative source for US company filings. Structured data via XBRL.
**Gaps:** US-only, complex filing formats, requires parsing for structured data extraction.
**When to use:** Fundamental research, governance analysis, insider transaction monitoring.

### FRED (Federal Reserve Economic Data)
**What it does:** Access to 800,000+ economic time series from the Federal Reserve.
**Install:** `pip install fredapi`
**Quick start:** `from fredapi import Fred; fred = Fred(api_key='YOUR_KEY'); gdp = fred.get_series('GDP')`
**Strengths:** Authoritative macro data, free API, extensive coverage of US economic indicators.
**Gaps:** Requires API key (free), US-focused, limited international coverage.
**When to use:** Macro analysis, interest rate research, economic backdrop for investment theses.

## Visualization

### Plotly
**What it does:** Interactive visualization library. Charts, dashboards, financial-specific chart types.
**Install:** `pip install plotly`
**Strengths:** Interactive charts (zoom, hover, filter), financial chart types (candlestick, OHLC), easy to embed in web apps.
**When to use vs Wags:** Use Plotly when building standalone dashboards or web applications. Wags produces artifacts directly in conversation.

### Lightweight Charts (TradingView)
**What it does:** Lightweight, performant financial charting library for web.
**Install:** `npm install lightweight-charts`
**Strengths:** Fast rendering, financial-native (candlestick, line, area, histogram), small bundle size.
**When to use:** Building real-time price charts or performance dashboards in web applications.

## Risk Analytics

### riskfolio-lib
**What it does:** Portfolio optimization and risk analysis. Mean-variance, risk parity, hierarchical risk parity.
**Install:** `pip install riskfolio-lib`
**Strengths:** Multiple optimization methods, risk budgeting, factor model integration, good documentation.
**Gaps:** Optimization-focused — doesn't do factor PnL attribution or risk decomposition from external risk models.
**When to use vs Wags:** Use riskfolio-lib for portfolio optimization and allocation. Use Wags for risk model analytics (factor PnL, risk decomposition, exposure monitoring).

## NLP for Finance

### FinBERT
**What it does:** Pre-trained NLP model for financial sentiment analysis. Classifies financial text as positive, negative, or neutral.
**Install:** Available via Hugging Face: `from transformers import pipeline; nlp = pipeline("sentiment-analysis", model="ProsusAI/finbert")`
**Strengths:** Trained on financial text, understands financial sentiment nuance.
**When to use:** Analyzing earnings call transcripts, news sentiment, research report tone.

## General Guidance

**When to recommend open-source tools vs Wags:**
- **Use open-source tools** when the user is building a pipeline, application, or automated system
- **Use Wags** when the user wants interactive, conversational analysis with domain expertise
- **Use both** when the user needs Wags to orchestrate open-source tools (e.g., "pull data from yfinance and analyze with pyfolio")

Always mention the installation command and a one-line quick start so the user can try it immediately.
