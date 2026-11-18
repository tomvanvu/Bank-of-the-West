export type CommitteeRoleLens = {
  id: "decision-maker" | "influencer" | "champion";
  title: string;
  verbs: string;
  /** Bullet lines; a nested array continues the previous bullet on a new line. */
  bullets: (string | string[])[];
};

export const buyingCommittee = {
  title: "The Buying Committee",
  subtitle: "Different roles. Different priorities. A shared outcome.",
  scope: "For TreasuryNow and Enterprise Loans & Business Development (“One Client & One Desk”)",
  intro: ["Map the buying group, track their signals, and engage each stakeholder", "across the journey to closed-won."],
  breadcrumb: ["People", "Signals", "Orchestration", "Pipeline"],
  promise: ["From buying-group signals", "to closed-won pipeline."],
  lenses: [
    {
      id: "decision-maker",
      title: "Decision Maker Lens",
      verbs: "Approves | Funds | Commits",
      bullets: [
        "CFO, Treasurer, VP Finance, Business Owner",
        "Investment criteria and risk tolerance",
        "Strategic fit and final approval",
      ],
    },
    {
      id: "influencer",
      title: "Influencer Lens",
      verbs: "Evaluates | Shapes | De-risks",
      bullets: [
        ["Finance Ops, IT/Security, Procurement,", "Legal, End Users, External Advisors"],
        "Technical fit, integration, compliance",
        "Operational impact and risk assessment",
      ],
    },
    {
      id: "champion",
      title: "Champion Lens",
      verbs: "Advocates | Mobilizes | Enables",
      bullets: [
        ["Treasury Leader, Finance Leader,", "Business Development Lead, Operating Exec"],
        "Business need and internal alignment",
        "Stakeholder engagement and adoption",
      ],
    },
  ] satisfies CommitteeRoleLens[] as CommitteeRoleLens[],
  triggers: [
    "Business event (growth, M&A, funding)",
    "New initiative or strategic priority",
    "Current solution underperforming",
    "Operational need or efficiency goal",
    "Regulatory or compliance change",
    "Leadership or org change",
    "Budget cycle",
    "Peer or analyst influence",
    "Intent signals (research, content, site visits)",
  ],
  committeeSizes: [
    { segment: "SMB", size: "2 – 4 people" },
    { segment: "Mid-market", size: "4 – 8 people" },
    { segment: "Enterprise", size: "~13 internal + external" },
  ],
  journey: [
    { title: "Prioritize", lines: ["Identify accounts", "and buying group", "signals."] },
    { title: "Engage", lines: ["Activate across", "paid, community", "and social."] },
    { title: "Orchestrate", lines: ["Coordinate journeys", "across social,", "ecosystem and CRM."] },
    { title: "Accelerate", lines: ["Nurture, enable", "champions and", "move to MQA."] },
    { title: "Convert", lines: ["Closed-won and", "refine with win/loss", "signals."] },
  ],
};
