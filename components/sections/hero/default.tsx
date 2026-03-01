import Image from "next/image";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

import Glow from "../../ui/glow";
import { Section } from "../../ui/section";

export default function Hero() {
  return (
    <Section className={cn("overflow-hidden pb-0 sm:pb-0 md:pb-0")}>
      <div className="max-w-container mx-auto flex flex-col gap-12 pt-16 sm:gap-16">
        <div className="flex flex-col items-center gap-6 text-center sm:gap-8">
          {/* Title — serif for hedgineer.io alignment */}
          <h1 className="animate-appear relative z-10 font-serif text-5xl leading-tight font-medium tracking-tight text-balance sm:text-7xl sm:leading-tight md:text-9xl md:leading-none">
            Meet Wags
          </h1>

          {/* Subtitle */}
          <p className="animate-appear relative z-10 font-serif text-xl font-extralight tracking-wide text-foreground/50 opacity-0 delay-75 sm:text-2xl md:text-3xl">
            Your right hand man
          </p>

          {/* Description */}
          <p className="text-md animate-appear text-muted-foreground relative z-10 max-w-[640px] font-light text-balance opacity-0 delay-150 sm:text-lg leading-relaxed">
            Wags is a Claude-native AI assistant designed for hedge funds
            and asset managers. It brings deep financial knowledge to your
            Claude sessions so you spend less time explaining and more time
            getting things done. Teach it your firm&apos;s conventions and
            workflows and it gets sharper over time. And as the AI landscape
            shifts, Wags helps you cut through the noise to find what actually
            matters for your work.
          </p>

          {/* Powered by + Hedgineer logo beneath */}
          <div className="animate-appear flex flex-col items-center gap-2.5 opacity-0 delay-200">
            <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground/60">
              Powered by
            </p>
            <a
              href={siteConfig.links.hedgineer}
              className="flex items-center gap-2.5 opacity-40 hover:opacity-60 transition-opacity"
            >
              <Image src="/hedgineer-mark.svg" alt="Hedgineer" width={18} height={28} />
              <Image src="/hedgineer-logo.svg" alt="Hedgineer" width={110} height={10} />
            </a>
          </div>

          {/* Steel blue glow */}
          <div className="relative w-full max-w-[720px]">
            <Glow variant="top" className="animate-appear-zoom opacity-0 delay-500" />
          </div>
        </div>
      </div>
    </Section>
  );
}
