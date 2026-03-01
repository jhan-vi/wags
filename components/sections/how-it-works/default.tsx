import {
  DownloadIcon,
  MessageSquareIcon,
  MonitorIcon,
  TerminalSquareIcon,
  TableIcon,
  LayoutDashboardIcon,
} from "lucide-react";

import { Section } from "../../ui/section";

const platforms = [
  { icon: <MonitorIcon className="size-4 stroke-[1.5]" />, name: "Claude Desktop" },
  { icon: <LayoutDashboardIcon className="size-4 stroke-[1.5]" />, name: "Cowork" },
  { icon: <TerminalSquareIcon className="size-4 stroke-[1.5]" />, name: "Claude Code" },
  { icon: <TableIcon className="size-4 stroke-[1.5]" />, name: "Claude in Excel" },
];

const steps = [
  {
    number: "01",
    icon: <DownloadIcon className="size-6 stroke-1" />,
    title: "Install the plugin",
    description:
      "Download the .plugin file and install in one click. No API keys, no account, no configuration.",
  },
  {
    number: "02",
    icon: <MessageSquareIcon className="size-6 stroke-1" />,
    title: "Type a command",
    description:
      "/wags to do the work. /wags-remember to teach it. /wags-whats-new to discover what's possible. That's the full interface.",
  },
];

export default function HowItWorks() {
  return (
    <Section id="how-it-works">
      <div className="max-w-container mx-auto flex flex-col items-center gap-12 sm:gap-16">
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="text-brand text-sm font-semibold tracking-wider uppercase">
            Get started
          </p>
          <h2 className="max-w-[640px] font-serif text-3xl leading-tight font-semibold sm:text-5xl sm:leading-tight">
            Two steps. Any Claude surface.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-16 max-w-[720px]">
          {steps.map((step) => (
            <div key={step.number} className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="text-brand text-4xl font-bold opacity-30">
                  {step.number}
                </span>
                <div className="text-brand">{step.icon}</div>
              </div>
              <h3 className="text-xl font-semibold">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Platforms */}
        <div className="flex flex-wrap justify-center gap-4 pt-4">
          {platforms.map((p) => (
            <div
              key={p.name}
              className="flex items-center gap-2 rounded-full border border-border/20 px-4 py-2 text-sm text-muted-foreground"
            >
              <span className="text-foreground/60">{p.icon}</span>
              {p.name}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
