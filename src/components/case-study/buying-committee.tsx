import { useEffect, useRef, useState } from "react";
import { Maximize2, RotateCcw, X, ZoomIn, ZoomOut } from "lucide-react";

import { BuyingCommitteeGraphic } from "@/components/case-study/buying-committee-graphic";
import { Button } from "@/components/ui/button";

/** 1 = whole graphic fits the viewer; higher levels scale from there. */
const ZOOM_LEVELS = [1, 1.5, 2, 3, 4];
/** Phones open the viewer at 200% so the text is legible straight away. */
const SMALL_SCREEN_ZOOM_INDEX = 2;

export function BuyingCommittee() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [zoomIndex, setZoomIndex] = useState(0);
  const zoom = ZOOM_LEVELS[zoomIndex];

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

  const openViewer = () => {
    setZoomIndex(window.matchMedia("(width <= 768px)").matches ? SMALL_SCREEN_ZOOM_INDEX : 0);
    setOpen(true);
  };

  return (
    <section id="buying-committee" className="committee" aria-labelledby="buying-committee-title">
      <div className="committee-intro">
        <p className="eyebrow">The buying committee</p>
        <h2 id="buying-committee-title" className="committee-title">
          Different roles. Different priorities. A shared outcome.
        </h2>
        <p className="committee-copy">
          For TreasuryNow and Enterprise Loans &amp; Business Development (“One Client / One Desk”), every deal was
          won by a committee, not a single buyer. The program mapped the buying group, tracked each stakeholder’s
          signals, and engaged decision makers, influencers, and champions across the journey to closed-won. Buying stages
          ran on different clocks by segment: upmarket enterprises run long, multi-stakeholder cycles, mid-market buyers need flexibility and automation, and
          SMBs buy fast.
        </p>
      </div>

      <figure className="committee-figure">
        <div className="committee-figure-bar">
          <p>Infographic · The buying committee</p>
          <Button variant="outline" className="committee-expand" onClick={openViewer} aria-haspopup="dialog">
            <Maximize2 aria-hidden /> Expand
          </Button>
        </div>
        <div className="committee-frame">
          <button
            type="button"
            className="committee-hit"
            onClick={openViewer}
            aria-haspopup="dialog"
            aria-label="Expand the buying committee infographic"
          >
            <BuyingCommitteeGraphic aria-hidden="true" focusable="false" />
          </button>
        </div>
        <figcaption>
          The buying committee: role lenses, buying triggers, committee size, buying stages by segment, and the
          signal-driven journey to closed-won. Select <strong>Expand</strong> for the full-resolution view.
        </figcaption>
      </figure>

      <dialog
        ref={dialogRef}
        className="committee-dialog"
        aria-labelledby="committee-dialog-title"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setOpen(false);
        }}
      >
        {open && (
          <div className="committee-viewer">
            <div className="committee-toolbar">
              <p id="committee-dialog-title">The buying committee</p>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Zoom out"
                  disabled={zoomIndex === 0}
                  onClick={() => setZoomIndex((i) => Math.max(0, i - 1))}
                >
                  <ZoomOut aria-hidden />
                </Button>
                <span className="committee-zoom" aria-live="polite">
                  {Math.round(zoom * 100)}%
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Zoom in"
                  disabled={zoomIndex === ZOOM_LEVELS.length - 1}
                  onClick={() => setZoomIndex((i) => Math.min(ZOOM_LEVELS.length - 1, i + 1))}
                >
                  <ZoomIn aria-hidden />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Reset zoom"
                  disabled={zoomIndex === 0}
                  onClick={() => setZoomIndex(0)}
                >
                  <RotateCcw aria-hidden />
                </Button>
                <Button variant="outline" size="icon" aria-label="Close" className="ml-2" onClick={() => setOpen(false)}>
                  <X aria-hidden />
                </Button>
              </div>
            </div>
            <div className="committee-canvas" tabIndex={0} aria-label="Infographic, scroll to pan">
              <BuyingCommitteeGraphic
                titleId="committee-dialog-graphic-title"
                className="committee-canvas-graphic"
                style={{ width: `calc(${zoom} * var(--committee-fit))` }}
              />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
