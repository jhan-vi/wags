import Image from "next/image";

import { siteConfig } from "@/config/site";

import { Footer } from "../../ui/footer";

export default function FooterSection() {
  return (
    <footer className="bg-background w-full px-4">
      <div className="max-w-container mx-auto">
        <Footer className="py-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row sm:items-center">
            <a href="#" className="flex items-center gap-2.5 text-xl font-bold">
              <Image
                src="/hedgineer-mark.svg"
                alt=""
                width={16}
                height={25}
                className="opacity-70"
              />
              <span className="font-serif font-medium tracking-tight">
                {siteConfig.name}
              </span>
            </a>
            <div className="text-muted-foreground flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm">
              <span>Built by Hedgineer.</span>
              <span>&copy; {new Date().getFullYear()} Hedgineer Technologies. All rights reserved.</span>
            </div>
          </div>
        </Footer>
      </div>
    </footer>
  );
}
