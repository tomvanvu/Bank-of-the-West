import { ArrowDown, ArrowRight, ExternalLink, Play, RefreshCw } from "lucide-react";

import { audienceGrid } from "@/data/audience-grid";

export function AudienceGrid() {
  const { stages, profiles, convergence, restructure } = audienceGrid;

  return (
    <section id="audience-grid" className="aud" aria-labelledby="aud-title">
      <div className="aud-intro">
        <p className="eyebrow">{audienceGrid.eyebrow}</p>
        <h2 id="aud-title" className="aud-title">
          {audienceGrid.title}
        </h2>
        <p className="aud-subtitle">{audienceGrid.subtitle}</p>
        {audienceGrid.copy.map((para) => (
          <p key={para} className="aud-copy">
            {para}
          </p>
        ))}
      </div>

      <div className="aud-grid" role="table" aria-label="Audience profiles across the ABM decision flow">
        <div className="aud-row aud-head" role="row">
          <span className="aud-corner" role="columnheader">
            Audience profile
          </span>
          {stages.map((stage, i) => (
            <span key={stage.id} className="aud-stage" role="columnheader">
              <small>{stage.step}</small>
              <strong>{stage.label}</strong>
              <em>{stage.note}</em>
              {i < stages.length - 1 ? <ArrowRight className="aud-stage-arrow" aria-hidden /> : null}
            </span>
          ))}
        </div>
        {profiles.map((profile) => (
          <div key={profile.id} className="aud-row" role="row" data-profile={profile.segment}>
            <div className="aud-profile" role="rowheader">
              <small>{profile.lob}</small>
              <strong>{profile.label}</strong>
              <span>{profile.who}</span>
            </div>
            {stages.map((stage) => (
              <div key={stage.id} className="aud-cell" role="cell" data-stage={stage.id}>
                <span className="aud-cell-label">{stage.label}</span>
                <ul>
                  {profile.cells[stage.id].map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ))}
      </div>

      <figure className="aud-spot">
        <div className="aud-spot-head">
          <p className="aud-label">{audienceGrid.partnerSpotlight.label}</p>
          <h3 className="aud-spot-title">{audienceGrid.partnerSpotlight.title}</h3>
          <p className="aud-spot-partners">{audienceGrid.partnerSpotlight.partners}</p>
        </div>
        <div className="aud-spot-story">
          {audienceGrid.partnerSpotlight.story.map((part) => (
            <div key={part.heading}>
              <h4>{part.heading}</h4>
              <p>{part.copy}</p>
            </div>
          ))}
        </div>
        <p className="aud-label aud-spot-engine-label">{audienceGrid.partnerSpotlight.creativeLabel}</p>
        <div className="aud-spot-creative">
          <a
            className="aud-spot-video"
            href={audienceGrid.partnerSpotlight.video.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Watch on YouTube: ${audienceGrid.partnerSpotlight.video.title} (opens in a new tab)`}
          >
            <span className="aud-spot-media">
              <img
                src={audienceGrid.partnerSpotlight.video.src}
                width={audienceGrid.partnerSpotlight.video.width}
                height={audienceGrid.partnerSpotlight.video.height}
                alt={audienceGrid.partnerSpotlight.video.alt}
                loading="lazy"
                decoding="async"
              />
            </span>
            <strong>
              {audienceGrid.partnerSpotlight.video.title} <ExternalLink aria-hidden />
            </strong>
            <span>
              <Play aria-hidden /> Watch the video · {audienceGrid.partnerSpotlight.video.caption}
            </span>
          </a>
          {audienceGrid.partnerSpotlight.ads.map((ad) => (
            <figure key={ad.title} className="aud-spot-ad">
              <span className="aud-spot-media">
                <img src={ad.src} width={ad.width} height={ad.height} alt={ad.alt} loading="lazy" decoding="async" />
              </span>
              <figcaption>
                <strong>{ad.title}</strong>
                <span>{ad.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="aud-label aud-spot-engine-label">{audienceGrid.partnerSpotlight.engineLabel}</p>
        <ol className="aud-spot-engine" aria-label="How the partner effort worked">
          {audienceGrid.partnerSpotlight.engine.map((e, i) => (
            <li key={e.step}>
              <span className="aud-spot-num">{i + 1}</span>
              <strong>{e.step}</strong>
              <span>{e.detail}</span>
            </li>
          ))}
        </ol>
      </figure>

      <figure className="aud-converge">
        <h3 className="aud-heading">{convergence.heading}</h3>
        <div className="aud-converge-flow">
          <div className="aud-inputs">
            <div className="aud-input">
              <p className="aud-label">{convergence.human.label}</p>
              <ul className="aud-chips">
                {convergence.human.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="aud-input">
              <p className="aud-label">{convergence.themes.label}</p>
              <ul className="aud-themes">
                {convergence.themes.items.map((item) => (
                  <li key={item.title}>
                    <small>{item.title}</small>
                    <strong>{item.message}</strong>
                    <span>{item.detail}</span>
                    <em>{item.audience}</em>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <ArrowRight className="aud-flow-arrow" aria-hidden />
          <div className="aud-core">
            <strong>{convergence.core.label}</strong>
            <span>{convergence.core.detail}</span>
          </div>
          <ArrowRight className="aud-flow-arrow" aria-hidden />
          <div className="aud-outcome">
            <strong>{convergence.outcome.label}</strong>
            <span>{convergence.outcome.detail}</span>
            <p className="aud-loop">
              <RefreshCw aria-hidden /> {convergence.loop}
            </p>
          </div>
        </div>
      </figure>

      <div className="aud-restructure">
        <h3 className="aud-heading">{restructure.heading}</h3>
        <div className="aud-restructure-flow">
          <ol aria-label="FY22 campaigns">
            <li className="aud-year">FY22</li>
            {restructure.before.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ol>
          <ArrowDown className="aud-restructure-arrow" aria-hidden />
          <ol aria-label="FY23 campaigns" className="is-new">
            <li className="aud-year">FY23</li>
            {restructure.after.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ol>
        </div>
        <p className="aud-muted">{restructure.note}</p>
      </div>
      <p className="ads-note">Source: {audienceGrid.source}</p>
    </section>
  );
}
