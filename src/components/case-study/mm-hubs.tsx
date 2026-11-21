import { useEffect, useRef, useState } from "react";
import { Maximize2, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { mmHubs } from "@/data/mm-hubs";

export function MmHubs() {
  const [openId, setOpenId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const open = mmHubs.hubs.find((h) => h.id === openId) ?? null;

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
    <div className="hubs">
      <p className="pillar-label hubs-label">{mmHubs.label}</p>
      <p className="hubs-copy">{mmHubs.copy}</p>
      <ul className="hubs-grid">
        {mmHubs.hubs.map((hub) => (
          <li key={hub.id}>
            <button type="button" className="hubs-card" onClick={() => setOpenId(hub.id)} aria-haspopup="dialog">
              <span className="hubs-media">
                <img src={hub.thumb} alt={hub.alt} loading="lazy" decoding="async" />
                <span className="ads-zoom" aria-hidden>
                  <Maximize2 />
                </span>
              </span>
              <span className="hubs-body">
                <small>{hub.section}</small>
                <strong>{hub.name}</strong>
                <span className="hubs-feature">{hub.feature}</span>
                <span className="hubs-pillar">Pillar · {hub.pillar}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="ads-dialog"
        aria-labelledby="hubs-dialog-title"
        onClose={() => setOpenId(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setOpenId(null);
        }}
      >
        {open ? (
          <div className="ads-viewer">
            <div className="ads-viewer-bar">
              <p id="hubs-dialog-title">
                Means &amp; Matters · {open.name}
              </p>
              <Button variant="outline" size="icon" aria-label="Close" onClick={() => setOpenId(null)}>
                <X aria-hidden />
              </Button>
            </div>
            <div className="hubs-scroll">
              <img src={open.full} width={open.fullWidth} height={open.fullHeight} alt={open.alt} />
            </div>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
