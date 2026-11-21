import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, Equal, Maximize2, Plus, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { avalanche, type AvalancheSlot, type DestinationId } from "@/data/wsj-avalanche";
import { cn } from "@/lib/utils";

const destinationLabel = Object.fromEntries(avalanche.destinations.map((d) => [d.id, d.label])) as Record<
  DestinationId,
  string
>;

/** Real stacking order of the 300×600 unit: two tiles, the brand frame, then the last tile. */
const unitStack = [
  { slot: 1, label: "Content tile 1", cta: "Watch the video ›" },
  { slot: 2, label: "Content tile 2", cta: "Read the article ›" },
  { slot: 0, label: "Brand frame", cta: "Connect with us" },
  { slot: 3, label: "Content tile 3", cta: "See infographic ›" },
];

export function AvalancheProgram() {
  const [openId, setOpenId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const open = avalanche.creatives.find((c) => c.id === openId) ?? null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <section className="aval" aria-labelledby="aval-title">
      <div className="aval-intro">
        <p className="eyebrow">{avalanche.eyebrow}</p>
        <h2 id="aval-title" className="aval-title">
          {avalanche.title}
        </h2>
        <p className="aval-copy">{avalanche.copy}</p>
      </div>

      {/* Why premium business media (audience story) */}
      <div className="aval-block">
        <h3 className="aval-heading">{avalanche.audience.heading}</h3>
        <ul className="aval-audience">
          {avalanche.audience.cards.map((card) => (
            <li key={card.title}>
              <h4>{card.title}</h4>
              <p>{card.copy}</p>
              {card.stats.map((stat) => (
                <p key={stat.value} className="aval-stat">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </p>
              ))}
            </li>
          ))}
        </ul>
      </div>

      {/* Strategy blend: always on + high visibility = multi-dimensional */}
      <div className="aval-block">
        <h3 className="aval-heading">{avalanche.blend.heading}</h3>
        <ol className="aval-blend">
          {avalanche.blend.steps.map((step, index) => (
            <li key={step.title} className={cn(step.highlight && "is-highlight")}>
              {index > 0 ? (
                <span className="aval-blend-op" aria-hidden>
                  {index === 1 ? <Plus /> : <Equal />}
                </span>
              ) : null}
              <div>
                <h4>{step.title}</h4>
                <p>{step.copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* The diagram: unit anatomy + five themes mapped to destinations */}
      <figure className="aval-block aval-diagram">
        <h3 className="aval-heading">How an avalanche unit works, and what each theme carried</h3>
        <div className="aval-diagram-grid">
          <div className="aval-anatomy">
            <p className="aval-label">Anatomy · 300×600</p>
            <ol className="aval-unit" aria-label="Avalanche unit stacking order">
              {unitStack.map((part) => (
                <li key={part.label} className={cn(part.slot === 0 && "is-brand")}>
                  <span>{part.label}</span>
                  <small>{part.cta}</small>
                </li>
              ))}
            </ol>
            <ArrowDown className="aval-anatomy-arrow" aria-hidden />
            <p className="aval-anatomy-out">Owned content hubs, then “Connect with us”</p>
          </div>

          <div className="aval-matrix-wrap">
            <p className="aval-label">Performance &amp; Incrementality Phases · Five custom themes · six-week sequenced runs bolstering continuity with affinities shaped with thought leadership</p>
            <div className="aval-matrix" role="table" aria-label="Avalanche themes and their content slots">
              <div className="aval-matrix-head" role="row">
                <span role="columnheader">Theme</span>
                {avalanche.slotHeadings.map((h) => (
                  <span key={h} role="columnheader">
                    {h}
                  </span>
                ))}
              </div>
              {avalanche.themes.map((theme) => (
                <div key={theme.id} className="aval-matrix-row" role="row">
                  <div className="aval-theme" role="rowheader">
                    <span className="aval-theme-num">{theme.number}</span>
                    <span>
                      <strong>{theme.name}</strong>
                      <small>{theme.theme}</small>
                      <small>
                        {[theme.lob, theme.banner, theme.goLive].filter(Boolean).join(" · ")}
                      </small>
                      {theme.creative ? (
                        <button type="button" className="aval-theme-view" onClick={() => setOpenId(theme.creative!)}>
                          View unit <ArrowRight aria-hidden />
                        </button>
                      ) : (
                        <small className="aval-theme-planned">Planned</small>
                      )}
                    </span>
                  </div>
                  {theme.slots.map((slot: AvalancheSlot, i: number) => (
                    <div key={i} className="aval-slot" data-dest={slot.destination} role="cell">
                      <span className="aval-slot-kind">{avalanche.slotHeadings[i]}</span>
                      <span>{slot.label}</span>
                      <small>
                        → {destinationLabel[slot.destination]}
                        {slot.next ? ` → ${destinationLabel[slot.next]}` : ""}
                      </small>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <ul className="aval-legend" aria-label="Destinations">
              {avalanche.destinations.map((d) => (
                <li key={d.id} data-dest={d.id}>
                  {d.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <ul className="aval-specs">
          {avalanche.specs.map((s) => (
            <li key={s.value}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      </figure>

      {/* Banner #2 storyboard */}
      <div className="aval-block aval-storyboard">
        <div>
          <h3 className="aval-heading">{avalanche.storyboard.heading}</h3>
          <p className="aval-muted">
            {avalanche.storyboard.copy} <strong className="aval-quote">{avalanche.storyboard.quote}</strong>
          </p>
        </div>
        <div className="aval-strip">
          <img
            src={avalanche.storyboard.src}
            width={avalanche.storyboard.width}
            height={avalanche.storyboard.height}
            alt={avalanche.storyboard.alt}
            loading="lazy"
          />
        </div>
      </div>

      {/* Forbes media story + discovery flow */}
      <div className="aval-block">
        <h3 className="aval-heading">{avalanche.forbes.heading}</h3>
        <ul className="aval-specs aval-forbes-stats">
          {avalanche.forbes.stats.map((s) => (
            <li key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
        <div className="aval-forbes">
          <div className="aval-flow" aria-label="How readers discover the content on Forbes.com">
            <ul className="aval-flow-entries">
              {avalanche.forbes.flow.entries.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
            <ArrowRight className="aval-flow-arrow" aria-hidden />
            <p className="aval-flow-hub">{avalanche.forbes.flow.hub}</p>
            <ArrowRight className="aval-flow-arrow" aria-hidden />
            <p className="aval-flow-exit">{avalanche.forbes.flow.exit}</p>
          </div>
          <div className="aval-forbes-detail">
            <p className="aval-label">Sample Sponsored Media &amp; Content Progression on WSJ</p>
            <ol className="aval-schedule">
              {avalanche.forbes.schedule.map((s) => (
                <li key={s.month}>
                  <strong>{s.month}</strong>
                  <span>
                    {s.story}
                    <small>{s.creative}</small>
                  </span>
                </li>
              ))}
            </ol>
            <p className="aval-muted">
              <strong>Targeting:</strong> {avalanche.forbes.targeting.join(" · ")}
            </p>
            <p className="aval-muted">
              <strong>Benchmarks:</strong> {avalanche.forbes.benchmark}
            </p>
          </div>
        </div>
      </div>

      {/* Creative gallery */}
      <div className="aval-block">
        <h3 className="aval-heading">Sample Sponsored Customized Media</h3>
        <ul className="aval-gallery">
          {avalanche.creatives
            .filter((c) => !c.sequence)
            .map((c) => (
              <li key={c.id} className={cn(c.width > c.height && "is-wide")}>
                <button type="button" onClick={() => setOpenId(c.id)} aria-haspopup="dialog" aria-label={`View larger: ${c.title}`}>
                  <img src={c.src} width={c.width} height={c.height} alt={c.alt} loading="lazy" decoding="async" />
                  <span className="ads-zoom" aria-hidden>
                    <Maximize2 />
                  </span>
                </button>
                <h4>{c.title}</h4>
                <p>{c.caption}</p>
              </li>
            ))}
        </ul>
        <p className="aval-label aval-seq-label">Sample of animated first-frame sequences · 300×600</p>
        <ul className="aval-gallery aval-sequences">
          {avalanche.creatives
            .filter((c) => c.sequence)
            .map((c) => (
              <li key={c.id} className={cn(c.full && "is-full")}>
                <button type="button" onClick={() => setOpenId(c.id)} aria-haspopup="dialog" aria-label={`View larger: ${c.title}`}>
                  <img src={c.src} width={c.width} height={c.height} alt={c.alt} loading="lazy" decoding="async" />
                  <span className="ads-zoom" aria-hidden>
                    <Maximize2 />
                  </span>
                </button>
                <h4>{c.title}</h4>
                <p>{c.caption}</p>
              </li>
            ))}
        </ul>
        <p className="ads-note">Source: {avalanche.source}</p>
      </div>

      <dialog
        ref={dialogRef}
        className="ads-dialog"
        aria-labelledby="aval-dialog-title"
        onClose={() => setOpenId(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setOpenId(null);
        }}
      >
        {open ? (
          <div className="ads-viewer">
            <div className="ads-viewer-bar">
              <p>WSJ custom avalanche</p>
              <Button variant="outline" size="icon" aria-label="Close" onClick={() => setOpenId(null)}>
                <X aria-hidden />
              </Button>
            </div>
            <div className="aval-viewer-stage">
              <img src={open.src} width={open.width} height={open.height} alt={open.alt} />
            </div>
            <div className="ads-viewer-caption">
              <h3 id="aval-dialog-title">{open.title}</h3>
              <p>{open.caption}</p>
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
