export type PillarSegment = "upmarket" | "mid-market" | "smb";

export type ContentPillar = {
  id: string;
  name: string;
  promise: string;
  why: string;
  insight?: { value: string; label: string };
  segments: PillarSegment[];
  stories: string[];
  hubs: string;
  channels: string;
};

export const contentPillars = {
  eyebrow: "Content strategy",
  title: "Five content pillars under one brand promise.",
  copy:
    "Every ad, article and avalanche tile maps to one of five pillars. The pillars earn attention and trust with the buying group, and a product-offer layer turns that trust into accounts. Each pillar is tied to a segment, a content hub and the channels that carry it.",
  promise: "The bank for a changing world",
  promiseNote: "Brand promise carried on every unit",
  segmentLabels: { upmarket: "Upmarket", "mid-market": "Mid-market", smb: "SMB" } satisfies Record<PillarSegment, string>,
  pillars: [
    {
      id: "positive-banking",
      name: "Positive Banking",
      promise: "Show what we do and don’t finance, and why it’s good for business.",
      why: "Sustainability is now a board-level strategy, so a bank’s financing choices are a reason to switch.",
      insight: { value: "94%", label: "of business leaders build sustainability into strategy" },
      segments: ["upmarket", "smb"],
      stories: [
        "What on Earth is your bank financing? (video)",
        "Banks have made climate pledges, now we need climate action",
        "We can’t solve the climate crisis without banks",
        "How climate change is costing your company",
        "Four reasons B Corps are the business model of the moment",
        "Playing with paint to save the planet",
      ],
      hubs: "What on Earth page · Means & Matters · Perspectives",
      channels: "WSJ avalanche · Forbes BrandVoice · social",
    },
    {
      id: "treasury",
      name: "Treasury Built for the New Normal",
      promise: "Help treasurers and CFOs modernize, consolidate and stay secure.",
      why: "Remote work, cyber threats and cross-border growth put treasury teams under new pressure.",
      insight: { value: "40%", label: "of C-level finance execs are reached via Forbes" },
      segments: ["upmarket"],
      stories: [
        "Introducing TreasuryNow",
        "COVID-19’s transformative impact on treasury",
        "What treasurers can do now about cyber-security threats",
        "CFO journeys · Journeys to treasury",
        "Banking without borders",
        "Are you navigating emerging treasury trends? (quiz)",
      ],
      hubs: "TreasuryNow page · Perspectives",
      channels: "WSJ avalanche · Forbes BrandVoice · LinkedIn · Meta",
    },
    {
      id: "industry",
      name: "Industry Growth Insight",
      promise: "Bring sector-specific outlooks to the verticals we bank.",
      why: "Vertical ABM lists respond to their own industry’s questions, not generic banking messages.",
      segments: ["upmarket"],
      stories: [
        "The benefits and trade-offs behind the CHIPS Act",
        "Wine’s distribution dilemma and new paths to growth",
        "How will wineries grow in 2023?",
        "Regenerative agriculture: soil advocacy comes of age",
        "6 ways sustainability is reshaping the business of food",
        "A techie rethinks the salad model",
      ],
      hubs: "Means & Matters · Perspectives",
      channels: "WSJ avalanche · Meta · Instagram · LinkedIn (ABM verticals: technology, food & agri)",
    },
    {
      id: "women-diverse",
      name: "Women & Diverse Business Owners",
      promise: "Champion women-owned, diverse and mission-driven businesses.",
      why: "2020 renewed the focus on diversity, and small-business owners want a bank that backs them.",
      insight: { value: "1,600+", label: "CEOs pledged to build more inclusive workplaces" },
      segments: ["smb"],
      stories: [
        "How to become a certified woman-owned business",
        "Insights from bold women growing their businesses",
        "Bossy Cosmetics: profile of a woman entrepreneur",
        "Farming While Female",
        "Nandia / MLK Hospital",
        "Mission-driven marketing that pops (A/B)",
      ],
      hubs: "Means & Matters · Forbes BrandVoice channel",
      channels: "Forbes BrandVoice · Meta · Instagram · WSJ avalanche",
    },
    {
      id: "wealth",
      name: "Wealth for Owners & Executives",
      promise: "Coalescing Brand Affinities × Trust × Wealth × Owners × Executives.",
      why: "Business owners’ personal wealth and company wealth are intertwined, so trust built on one opens the other.",
      segments: ["mid-market"],
      stories: [
        "6 questions about wealth planning to ask your advisor",
        "How to overcome family conflict in legacy planning",
      ],
      hubs: "Wealth Management content",
      channels: "Meta · LinkedIn · Bidtellect native",
    },
  ] satisfies ContentPillar[],
  offers: {
    heading: "Offer layer: where trust converts",
    items: [
      "Business checking: no minimum balance, apply in about 10 minutes",
      "Merchant Services: same-day funding on weekdays",
      "“Connect with us” brand frames and the TreasuryNow page",
    ],
  },
};
