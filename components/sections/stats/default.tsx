import { DownloadIcon, LayersIcon, ShieldCheckIcon } from "lucide-react";

import { Section } from "../../ui/section";

const highlights = [
  {
    icon: <DownloadIcon className="size-5 stroke-[1.5]" />,
    title: "Easy to install",
    description:
      "Download the plugin file, drop it into Claude Desktop, Cowork, or Code. No API keys, no accounts, no configuration.",
  },
  {
    icon: <LayersIcon className="size-5 stroke-[1.5]" />,
    title: "Vendor agnostic",
    description:
      "Works with the data you already have by uploading files to Claude, or teach Wags how to access your database and it will handle the rest.",
  },
  {
    icon: <ShieldCheckIcon className="size-5 stroke-[1.5]" />,
    title: "Your data stays yours",
    description:
      "No servers, no telemetry, no external integrations. Wags runs entirely within your Claude session. Nothing leaves.",
  },
];

export default function Stats() {
  return (
    <Section>
      <div className="container mx-auto max-w-[1000px]">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-12">
          {highlights.map((item, index) => (
            <div key={index} className="flex flex-col items-center gap-4 text-center">
              <div className="text-brand">{item.icon}</div>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-[280px]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
