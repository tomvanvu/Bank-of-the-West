import { ArrowRight } from "lucide-react";

import { project } from "@/data/bank-of-the-west";

export const pageSections = [
  { id: "challenge", label: "Challenge & approach" },
  { id: "buying-committee", label: "Buying committee" },
  { id: "abx", label: "ABX journey" },
  { id: "audience-grid", label: "Audience grid" },
  { id: "content-pillars", label: "Content pillars" },
  { id: "paid-media", label: "Paid media samples" },
  { id: "avalanche", label: "Avalanche units" },
  { id: "wsj-ecosystem", label: "WSJ ecosystem" },
  { id: "results", label: "Results" },
  { id: "glossary", label: "Glossary" },
];

export function OnThisPage() {
  return (
    <nav className="toc" aria-label="On this page">
      <p className="toc-label">On this page</p>
      <ol>
        {pageSections.map((s, i) => (
          <li key={s.id}>
            <a href={`#${s.id}`}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              {s.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

const shifts = [
  { area: "Targeting", from: "Named accounts", to: "Whole buying groups: decision makers, influencers and champions" },
  { area: "Media", from: "Top-of-funnel reach", to: "Sequenced always-on social plus high-impact Forbes, WSJ | Barron’s and Business Insider" },
  { area: "Messaging", from: "One message for everyone", to: "One message architecture, three buying motions, five content pillars" },
  { area: "Destination", from: "Generic product pages", to: "Owned hubs: Means & Matters, Perspectives and the TreasuryNow page" },
  { area: "Measurement", from: "Campaign-level reporting", to: "Line-of-business reporting with segment drill-down to MQA and MQBG" },
];

const signals = [
  { value: "1.6K", label: "engaged marketing qualified accounts (MQA)" },
  { value: "25.6K", label: "return & engaged buying-group contacts (MQBG)" },
  { value: "73%", label: "return & engaged MQA and linked MQBG contacts" },
  { value: "0.68×", label: "cost per business checking open vs. goal" },
];

export function CaseResults() {
  return (
    <section id="results" className="results" aria-labelledby="results-title">
      <p className="eyebrow">Results · What changed</p>
      <h2 id="results-title" className="results-title">
        From account coverage to closed-won pipeline.
      </h2>
      <p className="results-copy">
        Engaging the whole buying group, in sequence and on the right clock for each segment, moved the program past the top of
        the funnel. More target accounts engaged, more of them converted, and enterprise deals closed faster.
      </p>

      <ul className="results-metrics">
        {project.outcomes.map(([value, label]) => (
          <li key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </li>
        ))}
      </ul>
      <p className="results-note">Enterprise deal cycles ran about 24% shorter (9 → 6.8 months).</p>

      <h3 className="results-heading">What changed</h3>
      <div className="results-shifts" role="table" aria-label="Before and after">
        {shifts.map((s) => (
          <div key={s.area} className="results-shift" role="row">
            <span className="results-area" role="rowheader">
              {s.area}
            </span>
            <span className="results-from" role="cell">
              {s.from}
            </span>
            <ArrowRight aria-hidden />
            <span className="results-to" role="cell">
              {s.to}
            </span>
          </div>
        ))}
      </div>

      <h3 className="results-heading">Program signals</h3>
      <ul className="results-signals">
        {signals.map((s) => (
          <li key={s.label}>
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

const glossary: [string, string][] = [
  ["ABM", "Account-based marketing: coordinated, personalized programs aimed at named target accounts."],
  ["ABX", "Account-based experience: ABM extended across the full funnel and every touchpoint, through sales and service."],
  ["Buying group", "The decision makers, influencers and champions who make a purchase decision together."],
  ["MQA", "Marketing qualified account: an account whose combined engagement crosses a readiness threshold."],
  ["MQBG", "Marketing qualified buying group: engaged contacts across roles inside a qualified account."],
  ["SQO", "Sales qualified opportunity: a deal sales has accepted into the pipeline."],
  ["Upmarket · Mid-market · SMB", "Segments by company size, from large enterprises to small businesses."],
  ["CCB", "Corporate & Commercial Banking, the line of business serving upmarket companies."],
  ["SME", "Small and medium-sized enterprises, the small-business line of business."],
  ["WMG", "Wealth Management Group, serving owners, executives and high-net-worth clients."],
  ["WIB · WE", "Women in Business and Women Entrepreneurs, SME audience segments."],
  ["LOB", "Line of business."],
  ["TreasuryNow", "Bank of the West’s treasury management platform."],
  ["One Client / One Desk", "Enterprise Loans & Business Development model: one coordinated team for each client."],
  ["Avalanche unit", "WSJ custom 300×600 ad that stacks a brand frame with three content tiles."],
  ["ROS buyout", "Run-of-site buyout: owning the ad inventory across a site or section."],
  ["BrandVoice", "Forbes’ program for brand-authored articles published on Forbes.com."],
  ["Native & programmatic display", "Ads bought through automated platforms and matched to page context, such as Bidtellect, StackAdapt and Simpli.fi."],
  ["Intent data", "Signals that an account is researching a topic, from sources such as Bombora and Demandbase."],
  ["Retargeting", "Re-engaging people or accounts that already visited Bank of the West content."],
  ["Return & engaged", "Visitors who came back and spent meaningful time with the content activations, across more than six occurrences."],
];

export function Glossary() {
  return (
    <section id="glossary" className="glossary" aria-labelledby="glossary-title">
      <p className="eyebrow">Reference</p>
      <h2 id="glossary-title" className="results-title">
        Glossary.
      </h2>
      <dl>
        {glossary.map(([term, def]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{def}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
