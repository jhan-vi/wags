import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../ui/accordion";
import { Section } from "../../ui/section";

const faqItems = [
  {
    question: "How does Wags work?",
    answer:
      "Wags is a Claude plugin — a bundle of skills and commands that are accessible in your Claude sessions. Once installed, it's available in Claude Desktop, Cowork, and Claude Code. There's no separate server or API: Wags runs entirely inside your Claude session and adds domain knowledge that Claude can load on demand. Your data stays in your session; Wags doesn't send anything elsewhere.",
  },
  {
    question: "How does /wags-remember work?",
    answer:
      "When you tell Wags to remember something, it analyzes what you're teaching it and classifies it as the right type of component — a skill for domain knowledge, a command for repeatable workflows, or a behavioral rule for automatic checks. It then validates your input against its financial domain expertise, asks smart follow-up questions to fill in gaps, and encodes the result using Anthropic's best practices for building persistent Claude components.",
  },
  {
    question: "How does /wags-whats-new work?",
    answer:
      "/wags-whats-new is the single entry point for discovery — plugins, tools, and AI developments relevant to hedge fund workflows. It uses a three-layer approach: curated catalogs first (plugin assessments, newsletters, open-source tools), then live search (plugin registry, web) when needed, with everything filtered for relevance to your question.",
  },
  {
    question: "How often do updates to Wags get released?",
    answer:
      "The Hedgineer team updates Wags periodically, with new releases typically every week. Each release can add or refine skills, commands, and curated discovery content so Wags stays useful as the ecosystem and your workflow evolve.",
  },
  {
    question: "How can I submit feedback to the Hedgineer team?",
    answer:
      "The team welcomes feedback. It's what helps us make Wags better! Open a pull request on GitHub for direct code or documentation changes, or email wags@hedgineer.io with bug reports, enhancement ideas, or workflow suggestions.",
  },
];

export default function FAQ() {
  return (
    <Section id="faq">
      <div className="max-w-container mx-auto flex flex-col items-center gap-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="text-brand text-sm font-semibold tracking-wider uppercase">FAQ</p>
          <h2 className="text-center font-serif text-3xl font-semibold sm:text-5xl">
            Questions &amp; Answers
          </h2>
        </div>
        <Accordion type="single" collapsible className="w-full max-w-[800px]">
          {faqItems.map((item, index) => (
            <AccordionItem key={index} value={`item-${index + 1}`}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground max-w-[640px] text-balance">
                  {item.answer}
                </p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  );
}
