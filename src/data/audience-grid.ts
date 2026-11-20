export type GridStageId = "shortlist" | "sequence" | "affinity" | "confirm";

export type AudienceProfile = {
  id: string;
  label: string;
  lob: string;
  segment: "upmarket" | "mid-market" | "smb" | "partner";
  who: string;
  cells: Record<GridStageId, string[]>;
};

export const audienceGrid = {
  eyebrow: "Audience strategy · FY22 → FY23",
  title: "Top-Level Audience Profile Grid",
  subtitle: "Two buyer profiles, one decision flow, converging on TreasuryNow.",
  copy:
    "Wealth reaches executives and the C-suite. Women in business and owner-operators reach the companies they run. ABM short-lists both, sequenced media builds affinity and trust, and the journey ends in solution confirmation of TreasuryNow and the wider product portfolio.",
  stages: [
    { id: "shortlist", step: "01", label: "ABM short-list", note: "Who is in market" },
    { id: "sequence", step: "02", label: "Sequenced activations", note: "What they see, in order" },
    { id: "affinity", step: "03", label: "Affinity & trust", note: "Why Bank of the West" },
    { id: "confirm", step: "04", label: "Solution confirmation", note: "What they choose" },
  ] satisfies { id: GridStageId; step: string; label: string; note: string }[],
  profiles: [
    {
      id: "wealth-exec",
      label: "Wealth → Executives & C-suite",
      lob: "LOB CCB + Wealth Management",
      segment: "upmarket",
      who: "CEOs, CFOs, treasurers, boards and high-net-worth owners: the decision makers and champions.",
      cells: {
        shortlist: ["ABM Key Accounts", "ABM CCB", "ABM Technology", "ABM Food & Agri", "ABM Sustainability – CCB", "Retargeting"],
        sequence: ["WSJ avalanche & ROS buyout", "Forbes BrandVoice", "LinkedIn sponsored + Economic Update Live", "Meta feed & stories"],
        affinity: ["Augustin byline: the greening of banks", "CFO Journeys · Journey to Treasury", "Wealth & legacy planning"],
        confirm: ["TreasuryNow platform", "Treasury management", "Commercial banking", "Wealth management"],
      },
    },
    {
      id: "wib-owners",
      label: "WIB & business owners",
      lob: "LOB SME + Live Events",
      segment: "smb",
      who: "Women in business and owner-operators, segmented by revenue: the influencers who grow into decision makers.",
      cells: {
        shortlist: ["ABM SME WIB & WE ($250K–$500K, $500K–$1M)", "ABM Sustainability – SME", "Retargeting"],
        sequence: ["Meta feed & stories", "LinkedIn Live: Breaking Through", "Small Business Week", "Forbes Bold Women"],
        affinity: ["Bossy Cosmetics · Campfire Coffee · Village Vet", "Certified woman-owned business guide", "Working Women: 5 ideas"],
        confirm: ["Business checking", "Merchant Services", "TreasuryNow as they scale"],
      },
    },
    {
      id: "partners",
      label: "Purpose-aligned communities",
      lob: "Co-marketing · Backbone Media & The Conservatory Alliance",
      segment: "partner",
      who: "Conservation-minded members who overlap CCB and SME buying groups.",
      cells: {
        shortlist: ["ABM Conservatory Alliance membership list", "CCB + SME audiences"],
        sequence: ["Boosted sponsored posts", "National Park co-brand promotions"],
        affinity: ["Shared ESG purpose: protecting public lands"],
        confirm: ["Brand consideration across both LOBs"],
      },
    },
  ] satisfies AudienceProfile[],
  convergence: {
    heading: "Where it converges",
    human: {
      label: "Human to human",
      items: ["Founder & customer stories", "Live events & webinars", "Executive bylines"],
    },
    themes: {
      label: "Sustainability pillars",
      items: [
        { title: "What we eat", detail: "Food & agri, regenerative farming" },
        { title: "How we spend", detail: "Wealth, business checking" },
        { title: "Where we spend", detail: "Women-owned & local businesses" },
        { title: "How money moves", detail: "Treasury, cross-border, TreasuryNow" },
      ],
    },
    core: { label: "Brand affinity × trust", detail: "One brand and solution play" },
    outcome: {
      label: "TreasuryNow + financial product portfolio",
      detail:
        "Keeps decision makers, influencers and champions in ESG-chartered target industries within the brand and consideration phases of every product-mix buying stage.",
    },
    loop: "Retargeting & return-engaged frequency keep them in the domain",
  },
  restructure: {
    heading: "FY22 → FY23: campaigns regrouped to mirror lines of business",
    before: ["Evergreen", "TNow", "Live Events"],
    after: ["LOB CCB", "LOB SME", "Live Events (LOB SME)"],
    note: "Rolling segments up by LOB lets reporting zoom out to the business and down to each segment, with cross-segment comparisons. If the Scott Anderson Economic Update continues, Live Events also include CCB audiences.",
  },
  source: "FY23 Q1 B2B audience grid and Backbone Media boosted-post plan; FY23 Q1–Q2 campaign structure.",
};
