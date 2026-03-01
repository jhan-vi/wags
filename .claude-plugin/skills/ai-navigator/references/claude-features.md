# Claude Features & Surface Guide

Capability matrix across Claude surfaces to help users choose the right tool for their workflow.

*Last updated: February 2026.*

## Surface Comparison

| Capability | Claude Desktop | Cowork | Claude Code | Claude in Excel |
|-----------|---------------|--------|-------------|-----------------|
| Chat interface | Yes | Yes | Terminal | Excel sidebar |
| File access (read) | Upload only | Folder access | Full filesystem | Active workbook |
| File access (write) | Download | Folder write | Full filesystem | Active workbook |
| Code execution | No | Linux VM | Full terminal | Limited (VBA) |
| Web search | Yes | Yes | Yes | Yes |
| Browser automation | No | Yes (Chrome) | No | No |
| MCP connectors | Yes | Yes | Yes | Limited |
| Plugins | Yes | Yes | Yes | Limited |
| Scheduling | No | Yes | Yes (cron) | No |
| Excel manipulation | Via upload | Via code | Via code | Native |
| Image generation | Yes | Yes | Yes | No |
| Artifacts (HTML/React) | Yes | Yes | No | No |

## When to Recommend Each Surface

### Claude Desktop
**Best for:** Quick conversations, brainstorming, document review, one-off analysis.
- User uploads a file, gets analysis back
- No need for persistent file access or code execution
- Good for: "Read this research report and summarize the key points"

### Cowork
**Best for:** Multi-step workflows, file management, automated tasks, browser-based research.
- Persistent folder access — reads and writes to user's files
- Browser automation for web-based workflows
- Scheduling for recurring tasks
- Good for: "Every Friday, generate a performance report from the data in my folder"
- Good for: "Organize my research files by sector and create a summary document"

### Claude Code
**Best for:** Development workflows, data pipeline work, complex scripting, git operations.
- Full terminal access, any programming language
- Git integration for version control
- Best for engineers building tools, not for end-user analysts
- Good for: "Build a Python script that processes my risk model data"

### Claude in Excel
**Best for:** Working directly within a spreadsheet.
- Operates on the active workbook without leaving Excel
- Natural for spreadsheet-centric workflows
- Good for: "Add a sensitivity table to this model" or "Format this data as a proper financial table"

## Recommendation Decision Tree

"I want to..." → Recommended surface:

- **Analyze a file once** → Claude Desktop (upload) or Cowork (if in a folder)
- **Work with files repeatedly** → Cowork (persistent folder access)
- **Automate a recurring task** → Cowork (scheduling) or Claude Code (cron)
- **Build or modify code** → Claude Code
- **Work inside a spreadsheet** → Claude in Excel
- **Research on the web** → Cowork (browser automation) or Claude Desktop (web search)
- **Manage a project with multiple file types** → Cowork
- **Quick question or brainstorm** → Claude Desktop

## Feature Highlights for Hedge Fund Users

### Wags Plugin
Available on all surfaces. Provides domain expertise for portfolio analytics, risk, research models, and visualization regardless of which surface you use.

### Plugins & MCP Connectors
Connect to Slack, Linear, databases, and other services. Available on Desktop, Cowork, and Code. Check `search_mcp_registry` for current availability.

### Artifacts
Interactive HTML, React, and chart outputs. Available on Desktop and Cowork. Useful for building interactive dashboards, visualization reports, and data exploration tools.

### Scheduling
Set up recurring tasks (daily reports, weekly digests). Available on Cowork and Claude Code. Useful for: morning risk summaries, end-of-week performance reports, automated data processing.
