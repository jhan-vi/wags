"use client";

import { DownloadIcon, ExternalLinkIcon, Menu } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

import { siteConfig } from "@/config/site";

import { Button } from "../../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "../../ui/dialog";
import {
  Navbar as NavbarComponent,
  NavbarLeft,
  NavbarRight,
} from "../../ui/navbar";
import { Sheet, SheetContent, SheetTrigger } from "../../ui/sheet";

function InstallDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="default">
          <DownloadIcon className="mr-2 size-4" />
          Install
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogTitle className="font-serif text-xl">Install Wags</DialogTitle>
        <DialogDescription className="mt-1">
          Wags works anywhere Claude runs. Pick your platform below.
        </DialogDescription>

        <div className="mt-5 space-y-5">
          {/* Claude Desktop */}
          <div>
            <h4 className="text-sm font-semibold mb-2">Claude Desktop</h4>
            <ol className="text-sm text-muted-foreground space-y-2 list-decimal list-inside leading-relaxed">
              <li>
                Download <code className="text-foreground/70 bg-foreground/5 rounded px-1.5 py-0.5 text-xs">wags.plugin</code> from the{" "}
                <a
                  href="https://github.com/Hedgineer/wags/releases"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand hover:underline"
                >
                  releases page
                </a>
              </li>
              <li>Double-click the file — Claude Desktop will prompt you to install</li>
              <li>Confirm the install and you&apos;re ready to go</li>
            </ol>
          </div>

          {/* Cowork */}
          <div>
            <h4 className="text-sm font-semibold mb-2">Cowork</h4>
            <ol className="text-sm text-muted-foreground space-y-2 list-decimal list-inside leading-relaxed">
              <li>
                Download <code className="text-foreground/70 bg-foreground/5 rounded px-1.5 py-0.5 text-xs">wags.plugin</code> from the{" "}
                <a
                  href="https://github.com/Hedgineer/wags/releases"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand hover:underline"
                >
                  releases page
                </a>
              </li>
              <li>Open Cowork and drag the file into the window, or double-click to install</li>
            </ol>
          </div>

          {/* Claude Code */}
          <div>
            <h4 className="text-sm font-semibold mb-2">Claude Code</h4>
            <div className="text-sm text-muted-foreground leading-relaxed">
              Run this in your terminal:
              <pre className="mt-2 rounded-lg bg-foreground/5 border border-border/20 px-3 py-2 text-xs text-foreground/70 font-mono overflow-x-auto">
                claude plugin add https://github.com/Hedgineer/wags
              </pre>
            </div>
          </div>

          <div className="pt-2 border-t border-border/10">
            <a
              href="https://github.com/Hedgineer/wags"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5"
            >
              View on GitHub
              <ExternalLinkIcon className="size-3" />
            </a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <header className="sticky top-0 z-50 -mb-4 px-4 pb-4">
      <div className="fade-bottom bg-background/15 absolute left-0 h-24 w-full backdrop-blur-lg" />
      <div className="max-w-container relative mx-auto">
        <NavbarComponent>
          <NavbarLeft>
            <a href="#" className="flex items-center gap-2.5 text-xl font-bold">
              <Image src="/hedgineer-mark.svg" alt="Wags" width={16} height={25} className="opacity-70" />
              <span className="font-serif font-medium tracking-tight">{siteConfig.name}</span>
            </a>
            <nav className="hidden items-center gap-6 text-sm md:flex ml-8">
              <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
                Features
              </a>
              <a href="#use-cases" className="text-muted-foreground hover:text-foreground transition-colors">
                Use Cases
              </a>
              <a href="#faq" className="text-muted-foreground hover:text-foreground transition-colors">
                FAQ
              </a>
            </nav>
          </NavbarLeft>
          <NavbarRight>
            <a
              href="https://github.com/Hedgineer/wags"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden text-sm text-muted-foreground hover:text-foreground md:block"
            >
              GitHub
            </a>
            {mounted ? (
              <>
                <InstallDialog />
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="shrink-0 md:hidden">
                      <Menu className="size-5" />
                      <span className="sr-only">Toggle navigation menu</span>
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="right">
                    <nav className="grid gap-6 text-lg font-medium">
                      <span className="text-xl font-bold font-serif">Wags</span>
                      <a href="#features" className="text-muted-foreground hover:text-foreground">Features</a>
                      <a href="#use-cases" className="text-muted-foreground hover:text-foreground">Use Cases</a>
                      <a href="#faq" className="text-muted-foreground hover:text-foreground">FAQ</a>
                    </nav>
                  </SheetContent>
                </Sheet>
              </>
            ) : (
              <>
                <Button variant="default" disabled>
                  <DownloadIcon className="mr-2 size-4" />
                  Install
                </Button>
                <Button variant="ghost" size="icon" className="shrink-0 md:hidden" disabled>
                  <Menu className="size-5" />
                  <span className="sr-only">Toggle navigation menu</span>
                </Button>
              </>
            )}
          </NavbarRight>
        </NavbarComponent>
      </div>
    </header>
  );
}
