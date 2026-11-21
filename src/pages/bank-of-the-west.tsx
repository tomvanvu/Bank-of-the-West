import { ArrowLeft } from "lucide-react";

import { AdShowcase } from "@/components/case-study/ad-showcase";
import { AbxDiagram } from "@/components/case-study/abx-diagram";
import { AvalancheProgram } from "@/components/case-study/avalanche-program";
import { BuyingCommittee } from "@/components/case-study/buying-committee";
import { WsjEcosystem } from "@/components/case-study/wsj-ecosystem";
import { CaseResults, Glossary, OnThisPage } from "@/components/case-study/case-extras";
import { AudienceGrid } from "@/components/case-study/audience-grid";
import { ContentPillars } from "@/components/case-study/content-pillars";
import { CaseMetrics } from "@/components/case-study/case-metrics";
import { MoreSelectedWork } from "@/components/case-study/more-selected-work";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { moreSelectedWork, project } from "@/data/bank-of-the-west";
import { site } from "@/data/site";

export function BankOfTheWestPage() {
  return (
    <>
      <SiteHeader />
      <main className="site-wrap py-12">
        <Button variant="ghost" asChild className="mb-9">
          <a href={site.allWork}>
            <ArrowLeft aria-hidden /> All selected work
          </a>
        </Button>
        <div className="eyebrow">
          {project.category} · {project.period}
        </div>
        <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-tight md:text-5xl">{project.title}</h1>
        <p className="section-copy mt-6">{project.intro}</p>
        <p className="mt-5 text-xs text-muted-foreground">
          {project.client} · {project.role}
        </p>
        <img className="case-cover mt-10" src={project.image} width={1440} height={960} alt={project.imageAlt} />
        <CaseMetrics outcomes={project.outcomes} />
        <OnThisPage />
        <div id="challenge" className="case-prose grid gap-12 border-t border-border py-12 md:grid-cols-2">
          <section>
            <h2>The challenge</h2>
            <p>{project.challenge}</p>
          </section>
          <section>
            <h2>The approach</h2>
            <p>{project.approach}</p>
          </section>
        </div>
        <BuyingCommittee />
        <AbxDiagram />
        <AudienceGrid />
        <ContentPillars />
        <AdShowcase />
        <AvalancheProgram />
        <WsjEcosystem />
        <CaseResults />
        <Glossary />
        <MoreSelectedWork items={moreSelectedWork} />
      </main>
      <SiteFooter />
    </>
  );
}
