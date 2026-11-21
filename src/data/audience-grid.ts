import partnerCarbonTracker from "@/assets/ads/partner-carbon-tracker.webp";
import partnerClimateAccount from "@/assets/ads/partner-climate-account.webp";
import partnerKelpBillboard from "@/assets/ads/partner-kelp-sand-billboard.webp";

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
  title: "Top-level audience profile grid | ABM platforms.",
  subtitle: "Two buyer profiles, one decision flow, converging on TreasuryNow.",
  copy: [
    "Wealth reaches executives and the C-suite. Women in business and owner-operators reach the companies they run. Demandbase + multi-channel programmatic advertising platform + B2B data intelligence & intent data platforms.",
    "ABM short-lists both, sequenced media builds affinity and trust, and the journey ends in solution confirmation of TreasuryNow and the wider product portfolio.",
  ],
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
        sequence: ["WSJ avalanche & ROS buyout", "Forbes BrandVoice", "LinkedIn sponsored + Economic Update Live", "Meta, Instagram, LinkedIn, StackAdapt/Bombora interest & intent signals, contextual psychographic profile behaviors, programmatic contextual display, targeted/interest ads, feeds & stories"],
        affinity: ["Executive byline: the greening of banks", "CFO Journeys · Journey to Treasury", "Wealth & legacy planning"],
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
        shortlist: ["ABM SME WIB & WE", "ABM Sustainability – SME", "Retargeting"],
        sequence: ["Meta, Instagram, LinkedIn, Bidtellect/Simpli.fi programmatic contextual display, targeted/interest ads, feeds & stories", "LinkedIn Live: Breaking Through", "Small Business Week", "Forbes Bold Women"],
        affinity: ["Founder & customer stories", "Certified woman-owned business guide", "Working Women: 5 ideas"],
        confirm: ["Business checking", "Merchant Services", "TreasuryNow as they scale"],
      },
    },
    {
      id: "partners",
      label: "Purpose-aligned communities & ambassadors",
      lob: "Co-marketing · affiliate, ambassador & earned · Backbone Media & The Conservatory Alliance",
      segment: "partner",
      who: "Conservation-minded members, athletes, NGOs and sustainability brands whose networks overlap CCB and SME buying groups.",
      cells: {
        shortlist: [
          "ABM Conservatory Alliance membership list",
          "CCB + SME audiences",
          "Ambassador network: surfers, athletes, sustainability leaders, NGOs and brands",
        ],
        sequence: [
          "Boosted sponsored posts and National Park co-brand promotions",
          "Disappearing sand-art billboard for kelp-forest restoration",
          "Turnkey social share kit for ambassadors and partner brands",
          "Earned media outreach",
          "Meta, Instagram, X, LinkedIn",
        ],
        affinity: [
          "Shared ESG purpose: protecting public lands and ocean habitats",
          "Leave-no-trace creative that proves the message",
          "Trusted third-party voices instead of bank ads",
        ],
        confirm: [
          "Awareness of sustainable finance and fossil-fuel divestment",
          "Earned coverage in surf, outdoor and broadcast news",
          "Brand consideration across both LOBs",
        ],
      },
    },
  ] satisfies AudienceProfile[],
  partnerSpotlight: {
    label: "Paid, earned & organic · co-marketing spotlight",
    title: "Elevating cultural awareness of sustainable finance.",
    partners: "Backbone Media · The Conservatory Alliance · Sustainable Surf",
    story: [
      {
        heading: "Challenge",
        copy: "Bank of the West was encouraging people to move money away from the fossil-fuel industry, but sustainable finance was unknown to most of the public. It needed cultural awareness, not just ads.",
      },
      {
        heading: "Solution",
        copy: "Designed to leave no trace, a sand-art installation highlighted the bank’s work with Sustainable Surf to restore sea-kelp forests: the world’s first disappearing billboard, built to show disappearing habitats before they’re gone.",
      },
      {
        heading: "Results",
        copy: "Coverage landed in Surfline, Gearminded, NBC Bay Area and more, carrying the sustainable-finance message well beyond the bank’s own channels.",
      },
    ],
    creativeLabel: "Sample partner creative",
    video: {
      src: partnerKelpBillboard,
      width: 1200,
      height: 697,
      href: "https://youtu.be/W7_tP0tqN8Y",
      title: "Investing in kelp forests before they disappear",
      caption: "Bank of the West × Sustainable Surf: the disappearing sand-art billboard (video).",
      alt: "Aerial view of a sand-art billboard on a beach: kelp fronds beside the Bank of the West and Sustainable Surf logos and the words “Investing in kelp forests before they disappear”, as waves wash over it.",
    },
    ads: [
      {
        src: partnerClimateAccount,
        width: 900,
        height: 897,
        title: "The first bank account designed for climate action",
        caption: "Social ad over a coastal landscape.",
        alt: "Bank of the West ad: The first bank account designed for climate action, over a coastal bluff with purple wildflowers and the Pacific Ocean.",
      },
      {
        src: partnerCarbonTracker,
        width: 900,
        height: 824,
        title: "Track your carbon impact",
        caption: "1% for the Planet account with a CO₂ footprint view of everyday spending.",
        alt: "Bank of the West ad: Track your carbon impact, showing a phone app with a monthly CO₂ footprint chart and the carbon footprint of each transaction.",
      },
    ],
    engineLabel: "How the partner effort worked · paid media running alongside co-marketing",
    engine: [
      { step: "Climate & sustainability themes", detail: "Kelp-forest restoration, protecting public lands and fossil-fuel divestment set the shared story." },
      { step: "Bank of the West × affiliate", detail: "Co-branded with Backbone Media, The Conservatory Alliance and Sustainable Surf, including National Park promotions and the member list." },
      { step: "Activation", detail: "The disappearing sand-art billboard, transformed across social and other channels." },
      { step: "Ambassadors", detail: "A turnkey, social-ready share kit for surfers, athletes, sustainability leaders, NGOs and brands." },
      { step: "Organic posts boosted for prominence", detail: "The best partner and ambassador posts got paid boosts on Meta, Instagram, X and LinkedIn to extend their reach." },
      { step: "Paid & earned", detail: "Paid media on sustainability and climate themes ran alongside earned outreach, landing coverage in Surfline, Gearminded and NBC Bay Area." },
      { step: "Bank of the West & partner landing pages", detail: "Every touchpoint led to co-branded and Bank of the West sustainability pages." },
      { step: "Retarget", detail: "Engaged visitors fed back into ABM sustainability lists for CCB and SME." },
    ],
  },
  convergence: {
    heading: "Where it converges",
    human: {
      label: "Human to human",
      items: ["Founder & customer stories", "Live events & webinars", "Executive bylines"],
    },
    themes: {
      label: "Sustainability pillars · ABM/ABX message framework",
      items: [
        {
          title: "What we eat",
          message: "Finance the future of food.",
          detail: "Capital and insight for food & agri leaders building regenerative, resilient supply chains.",
          audience: "ABM Food & Agri · CCB",
        },
        {
          title: "How we spend",
          message: "Grow wealth with matched values & purpose.",
          detail: "Wealth planning for owners and executives, and business checking that matches their values.",
          audience: "Owners & C-suite · Wealth + SME",
        },
        {
          title: "Where we spend",
          message: "Back the businesses that build communities.",
          detail: "Banking, Merchant Services and visibility for women-owned and local businesses.",
          audience: "ABM SME WIB & WE",
        },
        {
          title: "How money moves",
          message: "Move money with control and confidence.",
          detail: "TreasuryNow, cash management and cross-border payments for CFOs and treasurers.",
          audience: "ABM Key Accounts · CCB",
        },
      ],
    },
    core: { label: "Brand Affinity × Trust", detail: "One brand and One Client / One Desk solution play" },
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
    note: "Rolling segments up by LOB lets reporting zoom out to the business and down to each segment, with cross-segment comparisons. After the final stage of the BMO acquisition, if the chief economist’s Economic Update continues, Live Events will also include CCB audiences.",
  },
  source: "FY23 Q1 B2B audience grid and Backbone Media boosted-post plan; FY23 Q1–Q2 campaign structure.",
};
