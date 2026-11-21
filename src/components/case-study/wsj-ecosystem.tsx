import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, Check, ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { wsjEcosystem, type EcoCategoryId } from "@/data/wsj-ecosystem";
import { cn } from "@/lib/utils";

type Filter = EcoCategoryId | "all";

const categoryById = Object.fromEntries(wsjEcosystem.categories.map((c, i) => [c.id, { ...c, number: i + 1 }]));

export function WsjEcosystem() {
  const [filter, setFilter] = useState<Filter>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const trackRef = useRef<HTMLUListElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const samples = filter === "all" ? wsjEcosystem.samples : wsjEcosystem.samples.filter((s) => s.category === filter);
  const open = openIndex === null ? null : samples[openIndex];

  const updateEdges = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setEdges({
      start: track.scrollLeft <= 4,
      end: track.scrollLeft + track.clientWidth >= track.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: 0 });
    updateEdges();
    const observer = new ResizeObserver(updateEdges);
    observer.observe(track);
    return () => observer.disconnect();
  }, [filter, updateEdges]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const isOpen = openIndex !== null;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
    document.documentElement.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [openIndex]);

  const scrollByPage = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth * 0.85, behavior: "smooth" });
  };

  const step = (direction: 1 | -1) =>
    setOpenIndex((i) => (i === null ? i : (i + direction + samples.length) % samples.length));

  return (
    <section id="wsj-ecosystem" className="eco" aria-labelledby="eco-title">
      <div className="eco-intro">
        <p className="eyebrow">{wsjEcosystem.eyebrow}</p>
        <h2 id="eco-title" className="eco-title">
          {wsjEcosystem.title}
        </h2>
        <p className="eco-copy">{wsjEcosystem.copy}</p>
      </div>

      <p className="eco-hint">Select a touchpoint to filter the snapshots below.</p>
      <ol className="eco-flow" aria-label="Ecosystem touchpoints">
        {wsjEcosystem.categories.map((cat, index) => {
          const count = wsjEcosystem.samples.filter((s) => s.category === cat.id).length;
          const active = filter === cat.id;
          return (
            <li key={cat.id} className={cn(cat.id === "landing" && "is-destination")}>
              {index > 0 ? <ArrowRight className="eco-flow-arrow" aria-hidden /> : null}
              <button
                type="button"
                className="eco-card"
                aria-pressed={active}
                aria-controls="eco-track"
                data-dimmed={filter !== "all" && !active}
                onClick={() => setFilter((f) => (f === cat.id ? "all" : cat.id))}
              >
                <span className="eco-card-head">
                  <span className="eco-num">{index + 1}</span>
                  <span className="eco-role">{cat.role}</span>
                  <span className="eco-count">{count} samples</span>
                </span>
                <strong>{cat.label}</strong>
                <span className="eco-card-copy">{cat.copy}</span>
                <span className="eco-specs">{cat.specs}</span>
                <span className="eco-cta" aria-hidden>
                  {active ? (
                    <>
                      <Check /> Showing {count} · Show all
                    </>
                  ) : (
                    <>
                      View {count} samples <ChevronRight />
                    </>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="ads-bar eco-bar">
        <div className="ads-filters" role="group" aria-label="Filter samples by touchpoint">
          {(["all", ...wsjEcosystem.categories.map((c) => c.id)] as Filter[]).map((id) => (
            <Button
              key={id}
              variant="outline"
              className="ads-filter"
              aria-pressed={filter === id}
              aria-controls="eco-track"
              onClick={() => setFilter(id)}
            >
              {id === "all" ? "All touchpoints" : `${categoryById[id].number}. ${categoryById[id].label}`}
            </Button>
          ))}
        </div>
        <div className="ads-nav">
          <span className="ads-count" aria-live="polite">
            {samples.length} snapshots
          </span>
          <Button variant="outline" size="icon" aria-label="Previous snapshots" disabled={edges.start} onClick={() => scrollByPage(-1)}>
            <ChevronLeft aria-hidden />
          </Button>
          <Button variant="outline" size="icon" aria-label="Next snapshots" disabled={edges.end} onClick={() => scrollByPage(1)}>
            <ChevronRight aria-hidden />
          </Button>
        </div>
      </div>

      <ul id="eco-track" className="eco-track" ref={trackRef} onScroll={updateEdges} aria-label="WSJ ecosystem snapshots">
        {samples.map((sample, index) => (
          <li key={sample.id} className="eco-slide">
            <button
              type="button"
              className="eco-media"
              onClick={() => setOpenIndex(index)}
              aria-haspopup="dialog"
              aria-label={`View larger: ${sample.title}`}
            >
              <img src={sample.src} width={sample.width} height={sample.height} alt={sample.alt} loading="lazy" decoding="async" />
              <span className="ads-zoom" aria-hidden>
                <Maximize2 />
              </span>
            </button>
            <div className="eco-slide-body">
              <p className="eco-slide-tag">
                <span>{categoryById[sample.category].number}</span>
                {categoryById[sample.category].label}
              </p>
              <h3>{sample.title}</h3>
              <p>{sample.meta}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="ads-note">Source: {wsjEcosystem.source}</p>

      <dialog
        ref={dialogRef}
        className="ads-dialog"
        aria-labelledby="eco-dialog-title"
        onClose={() => setOpenIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setOpenIndex(null);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
      >
        {open ? (
          <div className="ads-viewer">
            <div className="ads-viewer-bar">
              <p>
                {categoryById[open.category].label}
                <span className="ads-viewer-count">
                  {(openIndex ?? 0) + 1} / {samples.length}
                </span>
              </p>
              <Button variant="outline" size="icon" aria-label="Close" onClick={() => setOpenIndex(null)}>
                <X aria-hidden />
              </Button>
            </div>
            <div className="ads-viewer-stage">
              <Button variant="outline" size="icon" className="ads-viewer-prev" aria-label="Previous snapshot" onClick={() => step(-1)}>
                <ChevronLeft aria-hidden />
              </Button>
              <img key={open.id} src={open.src} width={open.width} height={open.height} alt={open.alt} style={{ "--ad-max-width": "1400px" } as CSSProperties} />
              <Button variant="outline" size="icon" className="ads-viewer-next" aria-label="Next snapshot" onClick={() => step(1)}>
                <ChevronRight aria-hidden />
              </Button>
            </div>
            <div className="ads-viewer-caption">
              <h3 id="eco-dialog-title">{open.title}</h3>
              <p>{open.meta}</p>
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
