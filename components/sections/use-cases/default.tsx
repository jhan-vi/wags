"use client";

import { useState } from "react";

import { Section } from "../../ui/section";

interface Message {
  role: "user" | "wags";
  text: string;
}

interface UseCase {
  command: string;
  tag: string;
  title: string;
  overview: string;
  conversation: Message[];
}

const useCases: UseCase[] = [
  // ─── /wags — Do the work (7 tutorials) ───
  {
    command: "/wags",
    tag: "Monthly Report",
    title: "Build a complete monthly performance report",
    overview:
      "Upload a positions file and Wags produces NAV summary, top/bottom contributors, sector attribution, and batting stats — with the right clarifying questions first.",
    conversation: [
      { role: "user", text: "Build me a monthly performance report for January. I want NAV and return summary, top/bottom 5 contributors, sector attribution, and batting stats for closed positions." },
      { role: "wags", text: "I can build that. Two quick questions — simple return or time-weighted? And is this one fund or should I aggregate across sleeves?" },
      { role: "user", text: "TWR. Just the main long/short fund." },
      { role: "wags", text: "Got it. I'll need your positions file with ticker, sector, market value, and daily PnL. If you have NAV I can calculate TWR directly. For batting stats, should I include partial exits or only full round-trips?" },
      { role: "user", text: "Full round-trips only. Here's the file." },
      { role: "wags", text: "Report complete. January TWR: +2.3%. Top 5 contributors led by NVDA (+$1.2M). Sector attribution shows Tech allocation effect +45bps, selection effect +82bps. Batting stats: 14 closed trades, 64% hit rate, 2.1x slugging ratio. Full report with charts attached." },
    ],
  },
  {
    command: "/wags",
    tag: "Factor Risk",
    title: "Decompose P&L into factor contributions",
    overview:
      "When the market moves one way and your portfolio moves another, Wags decomposes your PnL into factor contributions and idiosyncratic residual — showing exactly which exposures cost or earned money.",
    conversation: [
      { role: "user", text: "I lost money this month but the market was up. Help me figure out what happened." },
      { role: "wags", text: "Classic — let me decompose your PnL into factor contributions and idiosyncratic residual. I'll need your positions with daily PnL and your factor model data. Which risk model — Wolfe, Barra, Axioma?" },
      { role: "user", text: "Axioma US4. Here are the files." },
      { role: "wags", text: "Your short Momentum exposure cost you 180bps as Momentum rallied hard this month. Value factor added +40bps. On the idiosyncratic side, your SHOP short was the biggest detractor at -$890K. Here's the waterfall chart showing every factor's contribution." },
    ],
  },
  {
    command: "/wags",
    tag: "Research Models",
    title: "Parse and consolidate equity research models",
    overview:
      "Hand Wags an analyst's Excel model and it identifies the blocks, extracts assumptions, runs scenarios, and consolidates across multiple securities.",
    conversation: [
      { role: "user", text: "I have 12 analyst models for our TMT portfolio. Can you consolidate the key assumptions and output a comparison?" },
      { role: "wags", text: "I'll parse each model, identify the revenue and margin blocks, and extract the key assumptions. Upload them and I'll build a side-by-side comparison with revenue growth, EBITDA margin, and target price for each name." },
      { role: "user", text: "Here are all 12. Some are formatted differently." },
      { role: "wags", text: "Parsed all 12. Found 3 different model structures — handled each. Here's your comparison table: revenue CAGR ranges from 6% (CSCO) to 34% (NVDA), EBITDA margins from 22% to 61%. Two models had broken links I flagged. Summary attached." },
    ],
  },
  {
    command: "/wags",
    tag: "Exposure Analysis",
    title: "Analyze portfolio exposure across dimensions",
    overview:
      "Wags slices your portfolio by sector, geography, market cap, factor, or any custom dimension — showing gross, net, and long/short breakdowns.",
    conversation: [
      { role: "user", text: "Give me a full exposure breakdown — sector, geography, and market cap buckets. Include gross and net." },
      { role: "wags", text: "I'll need your current positions with market value and side (long/short). Do you have sector and country mapped already, or should I enrich from reference data?" },
      { role: "user", text: "Enrich it. Here's the file with ticker and market value." },
      { role: "wags", text: "Done. Your portfolio is 127% gross, 34% net long. Tech is your largest sector at 42% gross with a 12% net long bias. 78% is US-domiciled. Market cap: 65% large cap, 28% mid, 7% small. Treemap and breakdown table attached." },
    ],
  },
  {
    command: "/wags",
    tag: "Scenario Analysis",
    title: "Stress-test your portfolio against market scenarios",
    overview:
      "Define a macro scenario and Wags estimates the impact on your portfolio using factor sensitivities and historical analogues.",
    conversation: [
      { role: "user", text: "What happens to my book if we get a 2022-style rate shock — say 200bps in 3 months?" },
      { role: "wags", text: "I'll model this two ways. First, using your current factor exposures and the realized factor moves from Q1 2022. Second, a sensitivity-based estimate using duration and rate beta. Which do you want, or both?" },
      { role: "user", text: "Both. Here's my current portfolio." },
      { role: "wags", text: "Historical replay: estimated -4.2% impact, driven by your long Growth exposure (-310bps) and short Value hurting another -85bps. Sensitivity estimate: -3.8%. Your energy and financials longs would partially offset at +120bps. Detailed breakdown by position attached." },
    ],
  },
  {
    command: "/wags",
    tag: "Visualization",
    title: "Build financial visualizations that actually communicate",
    overview:
      "Wags creates treemaps, waterfalls, heatmaps, and time series charts — choosing the right visual for the data, not defaulting to tables.",
    conversation: [
      { role: "user", text: "I need a visualization that shows how our sector allocation changed over the last 6 months and what drove the PnL in each." },
      { role: "wags", text: "I'll create two linked views: a stacked area chart showing sector weights over time, and a waterfall chart showing cumulative PnL contribution by sector. Want me to separate allocation effect vs selection effect in the waterfall?" },
      { role: "user", text: "Yes, separate them. Here's the data." },
      { role: "wags", text: "Charts ready. The stacked area shows your Tech weight grew from 32% to 42% — most of that in Q4. The waterfall shows Tech contributed +380bps, split as +120bps allocation effect and +260bps selection. Healthcare was the biggest drag at -95bps, mostly selection. Interactive charts attached." },
    ],
  },
  {
    command: "/wags",
    tag: "Batting Stats",
    title: "Evaluate your trade win rate and profit quality",
    overview:
      "Wags calculates hit rate, slugging ratio, average winner vs loser, and holding period — giving you a honest view of trade quality over time.",
    conversation: [
      { role: "user", text: "Run batting stats on my closed trades for Q4. I want to see hit rate, average win vs loss, and how long I'm holding winners vs losers." },
      { role: "wags", text: "I'll compute round-trip PnL for each closed trade. Should I use FIFO or specific lot matching? And do you want to separate longs and shorts?" },
      { role: "user", text: "FIFO. Separate longs and shorts." },
      { role: "wags", text: "Q4 batting stats: Longs — 68% hit rate, avg winner +$340K, avg loser -$180K, 1.9x slug ratio, 23-day avg hold. Shorts — 52% hit rate, avg winner +$210K, avg loser -$290K, 0.7x slug ratio. You're holding losers on the short side 40% longer than winners. Full breakdown attached." },
    ],
  },

  // ─── /wags-remember — Learn and remember (5 tutorials) ───
  {
    command: "/wags-remember",
    tag: "Firm Conventions",
    title: "Teach Wags your firm's terminology and preferences",
    overview:
      "Wags validates what you teach it against domain knowledge and encodes it with financial precision — not just parroting back what you said.",
    conversation: [
      { role: "user", text: "/wags-remember — We always use time-weighted returns for formal reporting and simple returns for quick internal checks. Also, when I say 'the book' I mean our main long/short equity fund, not the credit sleeve." },
      { role: "wags", text: "Two things to encode. First: TWR via geometric compounding of daily returns / SOD NAV for formal reporting; simple return (PnL / average invested cost) for ad hoc analysis. Second: 'the book' = main L/S equity fund, not credit. Creating both as persistent skills. Sound right?" },
      { role: "user", text: "Perfect." },
      { role: "wags", text: "Done. Both memories saved. Next time you ask me to calculate returns for 'the book,' I'll use TWR on the L/S equity fund by default — no clarification needed." },
    ],
  },
  {
    command: "/wags-remember",
    tag: "Weekly Workflow",
    title: "Turn a weekly task into a one-command workflow",
    overview:
      "Wags classifies knowledge as commands, skills, or agents — whatever fits best. Repeatable tasks become commands you run in one step.",
    conversation: [
      { role: "user", text: "/wags-remember — Every Friday I need a weekly performance summary for the PM. Fund-level return (TWR), top 3 and bottom 3 contributors, net exposure by sector. Keep it to one page." },
      { role: "wags", text: "This is a repeatable workflow, so I'll create a command. It will: (1) calculate fund TWR for trailing 5 trading days, (2) rank contributors, take top/bottom 3, (3) compute net exposure as % of NAV by sector, (4) format as single-page report. I'll call it /weekly-summary. Anything missing?" },
      { role: "user", text: "Add benchmark comparison for the same period." },
      { role: "wags", text: "Added — fund TWR vs benchmark return and active return spread. Command created. Next Friday, just run /weekly-summary with your positions file and it executes in one step." },
    ],
  },
  {
    command: "/wags-remember",
    tag: "Model Structure",
    title: "Encode your team's research model layout",
    overview:
      "Once Wags knows your model structure, it can parse every future model from that team instantly — no re-explaining the layout.",
    conversation: [
      { role: "user", text: "/wags-remember — Our analysts always structure models with revenue on rows 15-40, COGS on 42-55, operating expenses on 57-75, and the DCF is on a separate tab called 'Valuation'. Target price is always cell G8 on that tab." },
      { role: "wags", text: "I'll encode this as a model template: revenue block rows 15-40, COGS 42-55, opex 57-75, DCF on 'Valuation' tab, target price at G8. When I parse your team's models, I'll jump straight to these locations instead of scanning. Want me to also flag models that deviate from this structure?" },
      { role: "user", text: "Yes — flag deviations and still try to parse them." },
      { role: "wags", text: "Done. Model template saved with deviation detection. Next time you upload a model, I'll parse it using this structure and flag any cells that don't match the expected layout." },
    ],
  },
  {
    command: "/wags-remember",
    tag: "Report Format",
    title: "Define how you want outputs formatted",
    overview:
      "Wags remembers your formatting preferences — fonts, layouts, chart styles, color schemes — and applies them consistently to every output.",
    conversation: [
      { role: "user", text: "/wags-remember — For any report I send to the PM, use our standard format: Calibri 10pt, dark navy headers, data tables with alternating gray rows, and charts should use our brand palette (navy, teal, gray). No gridlines on charts." },
      { role: "wags", text: "Encoding output formatting preferences: Calibri 10pt body, dark navy (#1B2A4A) headers, alternating row fill (#F5F5F5) on tables, brand chart palette [navy, teal, gray], no chart gridlines. These will apply to any PM-facing report I generate. Should I also apply this to the weekly summary command?" },
      { role: "user", text: "Yes, apply everywhere." },
      { role: "wags", text: "Done. All PM-facing outputs — including /weekly-summary — will now use your standard formatting. If you ever want a different style for a specific report, just say so in the prompt." },
    ],
  },
  {
    command: "/wags-remember",
    tag: "Risk Thresholds",
    title: "Set persistent risk monitoring rules",
    overview:
      "Teach Wags your risk limits and it will proactively flag breaches whenever it's analyzing your portfolio — without being asked.",
    conversation: [
      { role: "user", text: "/wags-remember — Our risk limits: no single position > 5% of NAV, no sector > 25% gross, and total portfolio gross should stay under 200%. Flag any breach when you're analyzing positions." },
      { role: "wags", text: "Encoding three risk limits as monitoring rules: (1) single-name concentration < 5% NAV, (2) sector gross < 25% NAV, (3) total gross < 200% NAV. I'll check these automatically any time I process your positions and flag breaches. Should I also include net exposure limits?" },
      { role: "user", text: "Not yet. Just those three for now." },
      { role: "wags", text: "Risk monitoring rules saved. Any time I analyze your positions — performance reports, exposure breakdowns, scenario analysis — I'll automatically check these limits and flag breaches at the top of the output." },
    ],
  },

  // ─── /wags-whats-new — Cut through the noise (5 tutorials) ───
  {
    command: "/wags-whats-new",
    tag: "Workflow Optimization",
    title: "Find a better way to do what you already do",
    overview:
      "Wags maps your current workflow to specific capabilities — its own skills, plugins, open-source tools, or Claude features — ranked by actual impact.",
    conversation: [
      { role: "user", text: "/wags-whats-new — I spend hours manually consolidating our analysts' research models from Excel. Is there a better way?" },
      { role: "wags", text: "Three options, ranked by impact. First: my research-models skill can parse Excel models and consolidate — you can do this right now with /wags. Second: use /wags-remember to encode your model structure once, and I'll parse every future model instantly. Third: Claude in Excel can work with .xlsx files natively. My recommendation: options 1+2 together. Encode the structure, then consolidation becomes one-command." },
    ],
  },
  {
    command: "/wags-whats-new",
    tag: "Plugin Discovery",
    title: "Find plugins that fit your actual workflow",
    overview:
      "Wags searches curated sources, the plugin registry, and the web — then filters for what's actually relevant to how you work.",
    conversation: [
      { role: "user", text: "/wags-whats-new — Are there any Claude plugins that can pull live market data? I want to overlay real-time prices on my analysis." },
      { role: "wags", text: "Checked the plugin registry and curated catalog. Two relevant options: a Bloomberg MCP connector that pipes live market data into Claude sessions if you have a terminal — real-time quotes, historicals, company data. If no Bloomberg, there's an open-source yfinance integration for delayed quotes. For your use case, Bloomberg connector is the better fit. Want me to walk you through setup?" },
    ],
  },
  {
    command: "/wags-whats-new",
    tag: "AI Updates",
    title: "Stay current on AI capabilities that matter to you",
    overview:
      "Wags curates AI news through the lens of your role — filtering out hype and surfacing what you can actually use today.",
    conversation: [
      { role: "user", text: "/wags-whats-new — I keep hearing about 'computer use' and 'MCP.' What actually matters for someone running a fundamental L/S book?" },
      { role: "wags", text: "Two things worth knowing. Computer use: Claude can now operate your desktop — open Excel, click through Bloomberg, fill forms. For you, that means automating data pulls that currently require manual copy-paste. MCP (Model Context Protocol): lets Claude connect to external data sources. Relevant plugins for L/S: Bloomberg data, portfolio management systems, risk platforms. The biggest unlock for you specifically: connecting your PMS via MCP so I can pull positions directly instead of you uploading files every time." },
    ],
  },
  {
    command: "/wags-whats-new",
    tag: "Tool Comparison",
    title: "Get honest comparisons between competing tools",
    overview:
      "Wags gives opinionated, fair comparisons — no salesmanship. It tells you what's good, what's not, and what fits your workflow.",
    conversation: [
      { role: "user", text: "/wags-whats-new — Should I use Claude in Excel or just upload spreadsheets to Claude Desktop? What's the tradeoff?" },
      { role: "wags", text: "Different tools for different jobs. Claude in Excel: best when you want to stay in the spreadsheet — formula help, formatting, small transformations. Think of it as a smart co-pilot inside Excel. Claude Desktop with Wags: best when you need domain intelligence — performance reports, risk decomposition, multi-file consolidation. The analysis happens outside Excel but the output is richer. My recommendation: use Claude in Excel for quick ad hoc work, use /wags for anything that requires financial domain knowledge." },
    ],
  },
  {
    command: "/wags-whats-new",
    tag: "Community Intel",
    title: "Discover what other fund professionals are building",
    overview:
      "Wags tracks the intersection of AI and fundamental investing — surfacing tools, workflows, and ideas from the community.",
    conversation: [
      { role: "user", text: "/wags-whats-new — What are other fundamental funds doing with AI right now? Anything creative?" },
      { role: "wags", text: "Three trends I'm tracking. First, automated earnings processing — funds are using Claude to parse transcripts and extract guidance changes in real-time during earnings season. Second, systematic idea generation — screening for dislocations between quant signals and fundamental consensus. Third, and this is newer — using AI to maintain living investment memos that update automatically as new data comes in. The first one is the most mature and easiest to implement. Want me to walk through how to set up earnings processing?" },
    ],
  },
];

// Group by command
const commandGroups = [
  { command: "/wags", label: "Do the work", cases: useCases.filter((u) => u.command === "/wags") },
  { command: "/wags-remember", label: "Learn and remember", cases: useCases.filter((u) => u.command === "/wags-remember") },
  { command: "/wags-whats-new", label: "Stay up to date", cases: useCases.filter((u) => u.command === "/wags-whats-new") },
];

/* ─── Claude-style message bubble ─── */
function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === "user";
  return (
    <div className={`flex flex-col gap-1.5 ${isUser ? "items-end" : "items-start"}`}>
      <span
        className={`text-[11px] font-medium tracking-wide uppercase ${
          isUser ? "text-foreground/40 pr-1" : "text-brand/70 pl-1"
        }`}
      >
        {isUser ? "You" : "Wags"}
      </span>
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-3 text-[13px] leading-relaxed ${
          isUser
            ? "bg-foreground/[0.07] text-foreground/80 rounded-tr-md"
            : "text-foreground/60 rounded-tl-md"
        }`}
      >
        {message.text}
      </div>
    </div>
  );
}

export default function UseCases() {
  const [activeGroupIndex, setActiveGroupIndex] = useState(0);
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const activeGroup = commandGroups[activeGroupIndex];
  const active = activeGroup.cases[activeCaseIndex];

  function selectGroup(idx: number) {
    setActiveGroupIndex(idx);
    setActiveCaseIndex(0);
  }

  return (
    <Section id="use-cases">
      <div className="max-w-container mx-auto flex flex-col items-center gap-12 sm:gap-16">
        {/* Section heading */}
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="text-brand text-sm font-semibold tracking-wider uppercase">
            See it in action
          </p>
          <h2 className="max-w-[700px] font-serif text-3xl leading-tight font-semibold sm:text-5xl sm:leading-tight">
            Real conversations, real output
          </h2>
          <p className="text-muted-foreground max-w-[600px] text-balance sm:text-lg">
            Each tutorial shows Wags working through a real scenario — the domain expertise
            you won&apos;t get from a generic AI assistant.
          </p>
        </div>

        {/* Command group tabs — horizontal at top */}
        <div className="flex flex-wrap justify-center gap-3">
          {commandGroups.map((group, index) => (
            <button
              key={group.command}
              onClick={() => selectGroup(index)}
              className={`rounded-lg px-5 py-2.5 text-sm font-medium transition-all ${
                activeGroupIndex === index
                  ? "bg-brand/15 text-brand border border-brand/30"
                  : "text-muted-foreground hover:text-foreground border border-border/10 hover:border-border/30"
              }`}
            >
              <code className="font-mono text-xs mr-2 opacity-70">{group.command}</code>
              {group.label}
            </button>
          ))}
        </div>

        {/* Two-column: vertical tutorial tabs on left, content on right */}
        <div className="w-full max-w-[1100px] flex flex-col lg:flex-row gap-6">
          {/* Vertical tutorial tabs */}
          <div className="lg:w-[200px] shrink-0 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0">
            {activeGroup.cases.map((uc, index) => (
              <button
                key={index}
                onClick={() => setActiveCaseIndex(index)}
                className={`text-left whitespace-nowrap lg:whitespace-normal rounded-lg px-3.5 py-2.5 text-[13px] font-medium transition-all shrink-0 ${
                  activeCaseIndex === index
                    ? "bg-brand/10 text-brand border border-brand/20"
                    : "text-muted-foreground hover:text-foreground border border-transparent hover:border-border/20"
                }`}
              >
                {uc.tag}
              </button>
            ))}
          </div>

          {/* Right content: title, overview, conversation */}
          <div className="flex-1 min-w-0">
            {/* Title & overview */}
            <div className="mb-5">
              <h3 className="text-xl font-semibold mb-2">{active.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-[680px]">
                {active.overview}
              </p>
            </div>

            {/* Conversation — Claude-style */}
            <div className="rounded-2xl border border-border/10 bg-card/50 overflow-hidden">
              {/* Minimal header */}
              <div className="flex items-center gap-2.5 px-5 py-3 border-b border-border/10">
                <div className="size-5 rounded-full bg-brand/20 flex items-center justify-center">
                  <span className="text-brand text-[10px] font-bold">W</span>
                </div>
                <span className="text-foreground/50 text-xs font-medium">Wags</span>
                <span className="text-foreground/20 text-xs">&middot;</span>
                <code className="text-foreground/30 text-[11px] font-mono">{active.command}</code>
              </div>

              {/* Messages */}
              <div className="flex flex-col gap-5 p-5 sm:p-6 max-h-[480px] overflow-y-auto">
                {active.conversation.map((msg, index) => (
                  <MessageBubble key={index} message={msg} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
