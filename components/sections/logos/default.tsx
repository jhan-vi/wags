import { Section } from "../../ui/section";

export default function Logos() {
  const platforms = [
    { name: "Claude Desktop", desc: "macOS & Windows" },
    { name: "Cowork", desc: "Task automation" },
    { name: "Claude Code", desc: "Terminal agent" },
    { name: "Claude in Excel", desc: "Spreadsheet agent" },
  ];

  return (
    <Section>
      <div className="max-w-container mx-auto flex flex-col items-center gap-8 text-center">
        <h2 className="text-md font-semibold sm:text-2xl">
          Works everywhere Claude does
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
          {platforms.map((p) => (
            <div key={p.name} className="flex flex-col items-center gap-1">
              <span className="text-foreground text-sm font-semibold">{p.name}</span>
              <span className="text-muted-foreground text-xs">{p.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
