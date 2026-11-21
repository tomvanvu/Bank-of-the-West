import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { adShowcase, type Ad, type AdSegmentId } from "@/data/ad-showcase";
import { cn } from "@/lib/utils";

type Filter = AdSegmentId | "all";

const segmentById = Object.fromEntries(adShowcase.segments.map((s) => [s.id, s]));

/** "All" view: alternate segments (upmarket, mid-market, SMB, ...) so the carousel opens on a mix. */
const interleaved = (() => {
  const queues = adShowcase.segments.map((segment) => adShowcase.ads.filter((ad) => ad.segment === segment.id));
  const out: Ad[] = [];
  for (let i = 0; out.length < adShowcase.ads.length; i++) queues.forEach((q) => q[i] && out.push(q[i]));
  return out;
})();

/** Wide display units get a wider slide so they stay legible in the carousel. */
const isWide = (ad: Ad) => ad.width / ad.height > 1.15;

export function AdShowcase() {
  const [filter, setFilter] = useState<Filter>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const trackRef = useRef<HTMLUListElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const ads = filter === "all" ? interleaved : adShowcase.ads.filter((ad) => ad.segment === filter);
  const openAd = openIndex === null ? null : ads[openIndex];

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
    const open = openIndex !== null;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    document.documentElement.style.overflow = open ? "hidden" : "";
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
    setOpenIndex((i) => (i === null ? i : (i + direction + ads.length) % ads.length));

  const chooseFilter = (next: Filter) => setFilter((current) => (current === next ? "all" : next));

  return (
    <section id="paid-media" className="ads" aria-labelledby="ads-title">
      <div className="ads-intro">
        <p className="eyebrow">{adShowcase.eyebrow}</p>
        <h2 id="ads-title" className="ads-title">
          {adShowcase.title}
        </h2>
        <p className="ads-copy">{adShowcase.copy}</p>
      </div>

      <ul className="ads-segments" aria-label="Segments">
        {adShowcase.segments.map((segment) => {
          const active = filter === segment.id;
          const count = adShowcase.ads.filter((ad) => ad.segment === segment.id).length;
          return (
            <li key={segment.id}>
              <button
                type="button"
                className="ads-segment"
                data-segment={segment.id}
                data-dimmed={filter !== "all" && !active}
                aria-pressed={active}
                aria-controls="ads-track"
                onClick={() => chooseFilter(segment.id)}
              >
                <span className="ads-segment-head">
                  <span className="ads-segment-label">{segment.label}</span>
                  <span className="ads-segment-count">
                    {count} sample ads{active ? " · showing" : ""}
                  </span>
                </span>
                <span className="ads-segment-program">{segment.program}</span>
                <span className="ads-segment-audience">{segment.audience}</span>
                <span className="ads-segment-stats">
                  {segment.stats.map((stat) => (
                    <span key={stat.label} className={cn(stat.statement && "ads-stat-statement")}>
                      <strong>{stat.value}</strong>
                      {stat.label}
                    </span>
                  ))}
                </span>
                <span className="ads-segment-channels">{segment.channels}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="ads-bar">
        <div className="ads-filters" role="group" aria-label="Filter ads by segment">
          {(["all", ...adShowcase.segments.map((s) => s.id)] as Filter[]).map((id) => (
            <Button
              key={id}
              variant="outline"
              className="ads-filter"
              data-segment={id}
              aria-pressed={filter === id}
              aria-controls="ads-track"
              onClick={() => setFilter(id)}
            >
              {id === "all" ? "All segments" : segmentById[id].label}
            </Button>
          ))}
        </div>
        <div className="ads-nav">
          <span className="ads-count" aria-live="polite">
            {ads.length} sample ads
          </span>
          <Button variant="outline" size="icon" aria-label="Previous ads" disabled={edges.start} onClick={() => scrollByPage(-1)}>
            <ChevronLeft aria-hidden />
          </Button>
          <Button variant="outline" size="icon" aria-label="Next ads" disabled={edges.end} onClick={() => scrollByPage(1)}>
            <ChevronRight aria-hidden />
          </Button>
        </div>
      </div>

      <ul id="ads-track" className="ads-track" ref={trackRef} onScroll={updateEdges} aria-label="Ad gallery">
        {ads.map((ad, index) => (
          <li key={ad.id} className={cn("ads-card", isWide(ad) && "ads-card-wide")} data-segment={ad.segment}>
            <button
              type="button"
              className="ads-media"
              onClick={() => setOpenIndex(index)}
              aria-haspopup="dialog"
              aria-label={`View larger: ${ad.headline} (${ad.platform} ${ad.format})`}
            >
              <img src={ad.src} width={ad.width} height={ad.height} alt={ad.alt} loading="lazy" decoding="async" />
              <span className="ads-zoom" aria-hidden>
                <Maximize2 />
              </span>
            </button>
            <div className="ads-card-body">
              <p className="ads-tags">
                <span className="ads-tag-segment">{segmentById[ad.segment].label}</span>
                <span>
                  {ad.platform} · {ad.format}
                </span>
              </p>
              <h3>{ad.headline}</h3>
              <p className="ads-campaign">
                {[ad.campaign, ad.flight].filter(Boolean).join(" · ")}
              </p>
              {ad.insight ? <p className="ads-insight">{ad.insight}</p> : null}
            </div>
          </li>
        ))}
      </ul>
      <p className="ads-note">
        Creative shown as delivered in-platform, taken from campaign wrap-up and flighting reports. Sources:{" "}
        {adShowcase.segments.map((s) => s.source).join("; ")}.
      </p>

      <dialog
        ref={dialogRef}
        className="ads-dialog"
        aria-labelledby="ads-dialog-title"
        onClose={() => setOpenIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setOpenIndex(null);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
      >
        {openAd ? (
          <div className="ads-viewer">
            <div className="ads-viewer-bar">
              <p>
                <span className="ads-tag-segment" data-segment={openAd.segment}>
                  {segmentById[openAd.segment].label}
                </span>
                <span className="ads-viewer-count">
                  {(openIndex ?? 0) + 1} / {ads.length}
                </span>
              </p>
              <Button variant="outline" size="icon" aria-label="Close" onClick={() => setOpenIndex(null)}>
                <X aria-hidden />
              </Button>
            </div>
            <div className="ads-viewer-stage" data-segment={openAd.segment}>
              <Button variant="outline" size="icon" className="ads-viewer-prev" aria-label="Previous ad" onClick={() => step(-1)}>
                <ChevronLeft aria-hidden />
              </Button>
              <img
                key={openAd.id}
                src={openAd.src}
                width={openAd.width}
                height={openAd.height}
                alt={openAd.alt}
                style={{ "--ad-max-width": `${Math.min(openAd.width * 2, 1200)}px` } as CSSProperties}
              />
              <Button variant="outline" size="icon" className="ads-viewer-next" aria-label="Next ad" onClick={() => step(1)}>
                <ChevronRight aria-hidden />
              </Button>
            </div>
            <div className="ads-viewer-caption">
              <h3 id="ads-dialog-title">{openAd.headline}</h3>
              <p>
                {[openAd.platform, openAd.format, openAd.campaign, openAd.flight].filter(Boolean).join(" · ")}
              </p>
              {openAd.insight ? <p className="ads-insight">{openAd.insight}</p> : null}
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
