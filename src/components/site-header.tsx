import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { Linkedin } from "@/components/icons/linkedin";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-wrap flex h-full items-center justify-between gap-5">
        <a href={site.home} aria-label="Tom Vu home" className="brand-mark">
          TV<span>.</span>
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {site.nav.map((item) => (
            <a key={item.label} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            asChild
            className="hidden size-8 text-muted-foreground hover:text-foreground sm:inline-flex"
          >
            <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="Tom Vu on LinkedIn">
              <Linkedin className="size-4" aria-hidden />
            </a>
          </Button>
          <Button variant="outline" asChild className="hidden text-xs sm:inline-flex">
            <a href={site.resume} target="_blank" rel="noreferrer">
              Résumé <ArrowUpRight aria-hidden />
            </a>
          </Button>
          <Button asChild className="text-xs">
            <a href={site.contact}>
              Let’s connect <ArrowUpRight aria-hidden />
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </Button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="border-t border-border bg-background md:hidden"
        >
          <div className="site-wrap flex flex-col py-3">
            {site.nav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="nav-link flex min-h-11 items-center"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a href={site.resume} target="_blank" rel="noreferrer" className="nav-link flex min-h-11 items-center">
              Résumé
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
