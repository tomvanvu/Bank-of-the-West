import { Linkedin } from "@/components/icons/linkedin";

import { site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="site-wrap flex flex-wrap items-center justify-between gap-5">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>{site.tagline}</span>
        <a
          href={site.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="Tom Vu on LinkedIn"
          className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
        >
          <Linkedin className="size-4" aria-hidden /> LinkedIn
        </a>
      </div>
      <p className="site-wrap mt-3">Further deep dives and references available on request.</p>
    </footer>
  );
}
