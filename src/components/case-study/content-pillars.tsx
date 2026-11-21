import { MmHubs } from "@/components/case-study/mm-hubs";
import { contentPillars } from "@/data/content-pillars";

export function ContentPillars() {
  const { pillars, segmentLabels, offers } = contentPillars;

  return (
    <section id="content-pillars" className="pillars" aria-labelledby="pillars-title">
      <div className="pillars-intro">
        <p className="eyebrow">{contentPillars.eyebrow}</p>
        <h2 id="pillars-title" className="pillars-title">
          {contentPillars.title}
        </h2>
        <p className="pillars-copy">{contentPillars.copy}</p>
      </div>

      <figure className="pillars-temple">
        <div className="pillars-roof">
          <small>{contentPillars.promiseNote}</small>
          <strong>“{contentPillars.promise}”</strong>
        </div>

        <ol className="pillars-grid">
          {pillars.map((pillar, index) => (
            <li key={pillar.id} className="pillar">
              <header>
                <span className="pillar-num">{index + 1}</span>
                <h3>{pillar.name}</h3>
              </header>
              <p className="pillar-promise">{pillar.promise}</p>
              <p className="pillar-why">{pillar.why}</p>
              {pillar.insight ? (
                <p className="pillar-insight">
                  <strong>{pillar.insight.value}</strong>
                  <span>{pillar.insight.label}</span>
                </p>
              ) : null}
              <div className="pillar-segments" aria-label="Segments">
                {pillar.segments.map((s) => (
                  <span key={s} data-segment={s}>
                    {segmentLabels[s]}
                  </span>
                ))}
              </div>
              <div className="pillar-stories">
                <p className="pillar-label">Sample stories</p>
                <ul>
                  {pillar.stories.map((story) => (
                    <li key={story}>{story}</li>
                  ))}
                </ul>
              </div>
              <dl className="pillar-meta">
                <div>
                  <dt>Hubs</dt>
                  <dd>{pillar.hubs}</dd>
                </div>
                <div>
                  <dt>Channels</dt>
                  <dd>{pillar.channels}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>

        <div className="pillars-base">
          <p className="pillar-label">{offers.heading}</p>
          <ul>
            {offers.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </figure>

      <MmHubs />
    </section>
  );
}
