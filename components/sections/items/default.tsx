import {
  BarChart3Icon,
  BrainCircuitIcon,
  CalendarCheckIcon,
  CompassIcon,
  FileSpreadsheetIcon,
  GitCompareArrowsIcon,
  LayersIcon,
  LineChartIcon,
  LightbulbIcon,
  ScatterChartIcon,
  SearchIcon,
  SettingsIcon,
} from "lucide-react";
import { ReactNode } from "react";

import { Section } from "../../ui/section";

interface Pillar {
  command: string;
  tagline: string;
  headline: string;
  narrative: string;
  capabilities: { icon: ReactNode; label: string; detail: string }[];
}

const pillars: Pillar[] = [
  {
    command: "/wags",
    tagline: "",
    headline: "Do the work.",
    narrative:
      "Describe the task in plain language — Wags handles the financial logic. It knows what data to ask for, what calculations apply, and how to present the result.",
    capabilities: [
      {
        icon: <LineChartIcon className="size-4 stroke-[1.5]" />,
        label: "Portfolio Analytics",
        detail: "Go from raw positions to a finished monthly report with returns, attribution, and batting stats",
      },
      {
        icon: <BarChart3Icon className="size-4 stroke-[1.5]" />,
        label: "Factor Risk Decomposition",
        detail: "Decompose your exposure, PnL, and risk into factor contributions",
      },
      {
        icon: <FileSpreadsheetIcon className="size-4 stroke-[1.5]" />,
        label: "Fundamental Research",
        detail: "Upload and analyze models, transcripts, and more to identify key insights",
      },
      {
        icon: <ScatterChartIcon className="size-4 stroke-[1.5]" />,
        label: "Data Science & Visualization",
        detail: "Create rich visualizations — treemaps, waterfalls, heatmaps — that capture insights more effectively than tables",
      },
    ],
  },
  {
    command: "/wags-remember",
    tagline: "",
    headline: "Learn and remember.",
    narrative:
      "Ask Wags to save your conventions, your model structures, your recurring workflows. Because your AI assistant should change for you, not the other way around.",
    capabilities: [
      {
        icon: <SettingsIcon className="size-4 stroke-[1.5]" />,
        label: "Firm Conventions",
        detail: "Encode your terminology, calculation preferences, and naming conventions so Wags speaks your language by default",
      },
      {
        icon: <LayersIcon className="size-4 stroke-[1.5]" />,
        label: "Model Structures",
        detail: "Teach it how your team lays out research models and it parses every future model from that starting point",
      },
      {
        icon: <CalendarCheckIcon className="size-4 stroke-[1.5]" />,
        label: "Recurring Workflows",
        detail: "Turn a reoccuring task like a weekly report into something that Wags can execute in one line",
      },
      {
        icon: <BrainCircuitIcon className="size-4 stroke-[1.5]" />,
        label: "Output Preferences",
        detail: "Define how you want reports formatted (fonts, layouts, chart styles) so Wags applies them consistently",
      },
    ],
  },
  {
    command: "/wags-whats-new",
    tagline: "",
    headline: "Stay up to date.",
    narrative:
      "AI moves fast and keeping up with it can be overwhelming. Wags filters through a curated catalog of tools, influencers, and news to provide you with curated guidance for how you keep getting better with AI.",
    capabilities: [
      {
        icon: <CompassIcon className="size-4 stroke-[1.5]" />,
        label: "Tool & Plugin Discovery",
        detail: "Find tools and plugins that fit your specific workflow, without browsing marketplaces or reading newsletters",
      },
      {
        icon: <LightbulbIcon className="size-4 stroke-[1.5]" />,
        label: "Workflow Suggestions",
        detail: "Ask 'is there a better way to do X with AI?' and get recommendations based on what's available ",
      },
      {
        icon: <SearchIcon className="size-4 stroke-[1.5]" />,
        label: "AI Updates That Matter",
        detail: "New capabilities filtered through the lens of your role so you can stay ahead of the curve without drowning in the noise.",
      }
    ],
  },
];

function CommandPillar({ pillar, index }: { pillar: Pillar; index: number }) {
  const isEven = index % 2 === 0;
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16 items-center">
      {/* Text side */}
      <div className={`flex flex-col gap-5 ${!isEven ? "lg:order-2" : ""}`}>
        <div className="flex items-center gap-3">
          <code className="text-brand bg-brand/10 border border-brand/20 rounded-md px-3 py-1 text-sm font-mono font-semibold">
            {pillar.command}
          </code>
          <span className="text-muted-foreground text-sm font-medium">{pillar.tagline}</span>
        </div>
        <h3 className="text-2xl font-semibold leading-snug sm:text-3xl">
          {pillar.headline}
        </h3>
        <p className="text-muted-foreground leading-relaxed">
          {pillar.narrative}
        </p>
      </div>

      {/* Capabilities side */}
      <div className={`${!isEven ? "lg:order-1" : ""}`}>
        <div className="glass-3 rounded-xl p-6 space-y-5">
          {pillar.capabilities.map((cap, i) => (
            <div key={i} className="flex gap-4">
              <div className="text-brand mt-0.5 shrink-0">{cap.icon}</div>
              <div>
                <div className="text-sm font-semibold mb-1">{cap.label}</div>
                <div className="text-muted-foreground text-sm leading-relaxed">
                  {cap.detail}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Items() {
  return (
    <Section id="features">
      <div className="max-w-container mx-auto flex flex-col gap-20 sm:gap-32">
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="text-brand text-sm font-semibold tracking-wider uppercase">
            Three commands
          </p>
          <h2 className="max-w-[720px] text-center font-serif text-3xl leading-tight font-semibold sm:text-5xl sm:leading-tight">
            How Wags works
          </h2>
          <p className="text-muted-foreground max-w-[640px] text-balance sm:text-lg">
            Each command is a different way to work with Wags — do the analysis, teach it your process, or find out what&apos;s possible.
          </p>
        </div>

        {pillars.map((pillar, index) => (
          <CommandPillar key={pillar.command} pillar={pillar} index={index} />
        ))}
      </div>
    </Section>
  );
}
