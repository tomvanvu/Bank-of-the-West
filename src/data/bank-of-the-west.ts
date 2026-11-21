import coverImage from "@/assets/bank-of-the-west.jpg";

export type Outcome = [value: string, label: string];

export const project = {
  slug: "bank-of-the-west",
  client: "Bank of the West (BMO)",
  category: "ABX & account-based marketing",
  period: "2020 — 2023",
  role: "Digital Growth Partner & Performance Marketing Manager",
  title: "Penetrating buying groups, not just accounts.",
  intro:
    "Tiered 1:1, 1:few, and 1:many Demandbase ABM programs extended into a full-funnel ABX motion for one of the nation’s leading regional banks.",
  challenge:
    "Financial-services marketing often stops at the top of the funnel. The mandate: methodically penetrate enterprise buying groups in the mid-funnel, where deals stall, and turn account coverage into closed-won pipeline.",
  approach:
    "Orchestrated tiered 1:1, 1:few, and 1:many Demandbase ABM programs paired with tailored paid media and integrated community and social ecosystems. Adobe Journey Optimizer aligned social, ecosystem surfaces, and CRM touchpoints, while mid-funnel accelerator programs and nudge outreach boosters personalized nurture toward MQA performance and close/won opportunities.",
  image: coverImage,
  imageAlt: "Bank of the West and BNP Paribas branch storefront",
  outcomes: [
    ["+155%", "ABM account acquisition"],
    ["+89%", "Tier 1 win rate vs control accounts"],
    ["+188%", "SQOs in priority verticals"],
    ["9 → 6.8 mo", "Enterprise deal cycle"],
  ] satisfies Outcome[],
  cardHeading: "Bank of the West (BMO)",
  cardDescription: "Buying group intelligence and coordinated ABX journeys accelerated enterprise opportunities.",
};

export type BuyingRolePhase = {
  focus: string;
  action: string;
  signal: string;
};

export type BuyingRole = {
  id: "decision-maker" | "influencer" | "champion";
  label: string;
  function: string;
  titles: string;
  readiness: string;
  phases: BuyingRolePhase[];
};

export const buyingRoles: BuyingRole[] = [
  {
    id: "decision-maker",
    label: "Decision maker",
    function: "Finance & executive leadership",
    titles: "Titles: CFO · Treasurer · VP Finance",
    readiness: "Business case & investment confidence",
    phases: [
      {
        focus: "Prime strategic relevance",
        action: "Identify business priorities, financial needs, and the authority behind the decision.",
        signal: "Business need + decision authority",
      },
      {
        focus: "Warm investment confidence",
        action: "Connect relevant insight and peer evidence to value, risk, and strategic fit.",
        signal: "Value questions + evidence engagement",
      },
      {
        focus: "Align the business case",
        action: "Respond to executive concerns while influencers evaluate fit on their own timelines.",
        signal: "Business case gaps + stakeholder alignment",
      },
      {
        focus: "Enable executive sponsorship",
        action:
          "Equip internal advocates with a defensible case and bring the decision maker into the next conversation.",
        signal: "Sponsorship + decision criteria",
      },
    ],
  },
  {
    id: "influencer",
    label: "Influencer",
    function: "Operations, technology & risk",
    titles: "Titles: Controller · IT Director · Risk Manager",
    readiness: "Practical fit & evaluation confidence",
    phases: [
      {
        focus: "Prime functional relevance",
        action: "Surface role specific needs, operational friction, and evaluation responsibilities.",
        signal: "Functional needs + evaluation remit",
      },
      {
        focus: "Warm evaluation interest",
        action: "Use practical content and relevant examples to connect the offer to everyday requirements.",
        signal: "Use case interest + evaluation questions",
      },
      {
        focus: "Resolve functional concerns",
        action:
          "Coordinate evidence around implementation, controls, and fit without assuming executive readiness.",
        signal: "Fit questions + unresolved objections",
      },
      {
        focus: "Convert confidence into advocacy",
        action:
          "Give supportive evaluators proof to share and a meaningful next step toward internal endorsement.",
        signal: "Internal endorsement + proof sharing",
      },
    ],
  },
  {
    id: "champion",
    label: "Champion",
    function: "An advocacy role across job functions",
    titles: "Titles: Treasury Manager · Finance Director · Operations Lead",
    readiness: "Personal conviction & internal advocacy",
    phases: [
      {
        focus: "Identify potential champions",
        action: "Find people with a relevant need, motivation to change, and connections across the buying group.",
        signal: "Motivation + internal influence",
      },
      {
        focus: "Warm personal conviction",
        action:
          "Build trust with useful insight, peer stories, and content that helps them articulate the opportunity.",
        signal: "Repeat engagement + shared content",
      },
      {
        focus: "Build champion confidence",
        action: "Tailor proof to their concerns and help them bridge stakeholders at different buying stages.",
        signal: "Stakeholder introductions + objections",
      },
      {
        focus: "Activate internal advocacy",
        action: "Equip champions with a shareable business case and support introductions to decision makers.",
        signal: "Advocacy + decision maker access",
      },
    ],
  },
];

export type AbxStage = {
  title: string;
  items: string[];
  emphasis: string;
  providers?: { name: string; role: string }[];
  detail?: string;
  caption?: string;
  signal?: string;
};

export const abxDiagram = {
  kicker: "ABX growth strategy",
  title: "ABX: from buying-group signals to closed-won pipeline.",
  roleHeading: "One buying group. Different paths to readiness.",
  rolePremise:
    "Job function, decision authority, and individual intent shape each buying stage. A decision maker may still be weighing value while an influencer evaluates fit and a champion builds internal support.",
  roleNote:
    "Example role lenses, not individual stage assignments. Champions can also be decision makers or influencers; titles alone do not establish readiness.",
  cycleHeading: "Continuous buying group development · 01–04",
  cycle: ["Buying group signals", "Prime interest", "Warm engagement", "Enable champions", "Refreshed signals"],
  cycleCopy:
    "At every phase: read each person’s signals, adapt the next interaction, and revisit earlier needs. Priming, warming, and champion development overlap rather than advance in lockstep.",
  stages: [
    {
      title: "Prioritize",
      items: ["1:1 Strategic accounts", "1:few Account clusters", "1:many Scaled audiences"],
      emphasis: "Account + buying group signals",
      providers: [
        { name: "Bombora", role: "Intent signal provider" },
        { name: "Demandbase", role: "Account + buying group intelligence/orchestration" },
        { name: "StackAdapt", role: "Paid media activation" },
      ],
      detail: "Demandbase account tiers",
      signal: "Priority signals",
    },
    {
      title: "Engage",
      items: ["Paid media", "Community", "Social"],
      emphasis: "Personalized engagement across priority audiences",
      signal: "Engagement signals",
    },
    {
      title: "Orchestrate",
      items: ["Social", "Ecosystem", "CRM"],
      emphasis: "Journey orchestration",
      detail: "Adobe Journey Optimizer",
      caption: "Signals trigger coordinated journeys",
      signal: "Next best action",
    },
    {
      title: "Accelerate",
      items: ["Mid-funnel programs", "Meaningful next best actions", "Sales nudges", "Personalized nurture"],
      emphasis: "MQA / sales handoff",
      signal: "Sales handoff",
    },
    {
      title: "Convert",
      items: [],
      emphasis: "Closed-Won Opportunities",
    },
  ] satisfies AbxStage[] as AbxStage[],
  feedback: "Closed-loop learning → Refine & reactivate",
  feedbackDetail: "Pipeline + win/loss signals refine audience priorities",
  results: [
    { value: "+155%", label: "ABM account acquisition" },
    { value: "+89%", label: "Tier 1 win rate vs control" },
    { value: "+188%", label: "SQOs in priority verticals" },
    { value: "9 → 6.8 MONTHS", label: "Enterprise deal cycle" },
  ],
};

export const moreSelectedWork = [
  { title: "Mirastar", href: "https://tomvanvustrategicgrowthlab.com/work/mirastar" },
  { title: "Atmel (Microchip)", href: "https://tomvanvustrategicgrowthlab.com/work/atmel" },
  { title: "Google × Atmel", href: "https://tomvanvustrategicgrowthlab.com/work/google-atmel" },
  {
    title: "From Engineering & Developer Adoption to Design Wins",
    href: "https://tomvanvustrategicgrowthlab.com/work/growth-digital-organic-abm-program-at-atmel",
  },
  {
    title: "Bank Consulting x Product Led Growth x Personalization",
    href: "https://tomvanvustrategicgrowthlab.com/work/the-brain",
  },
];
