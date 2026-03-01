import { ArrowRightIcon } from "lucide-react";

import { Button } from "../../ui/button";
import Glow from "../../ui/glow";
import { Section } from "../../ui/section";

export default function CTA() {
  return (
    <Section className="group relative overflow-hidden">
      <div className="max-w-container relative z-10 mx-auto flex flex-col items-center gap-8 text-center">
        {/* Enterprise CTA */}
        <div className="glass-3 rounded-2xl p-8 sm:p-12 max-w-[800px] w-full mb-8">
          <p className="text-brand text-sm font-semibold tracking-wider uppercase mb-4">
            Enterprise
          </p>
          <h3 className="text-2xl font-semibold sm:text-3xl mb-4">
            Ready to take it to the next level?
          </h3>
          <p className="text-muted-foreground max-w-[600px] mx-auto mb-6 text-balance">
            Connect with the Hedgineer team to learn how their enterprise offering can help you build a bolder enterprise-wide AI strategy,
            fully equipped with a custom AI platform, usage analytics, and AI-native dashboards on desktop and mobile.
          </p>
          <Button variant="glow" size="lg" asChild>
            <a href="mailto:info@hedgineer.io?subject=Connect%20with%20Hedgineer">
              Connect with Hedgineer
              <ArrowRightIcon className="ml-2 size-4" />
            </a>
          </Button>
        </div>

      </div>
      <div className="absolute top-0 left-0 h-full w-full translate-y-[1rem] opacity-80 transition-all duration-500 ease-in-out group-hover:translate-y-[-2rem] group-hover:opacity-100">
        <Glow variant="bottom" />
      </div>
    </Section>
  );
}
