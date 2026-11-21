import positive1 from "@/assets/ads/wsj-avalanche-positive-1.webp";
import positive2 from "@/assets/ads/wsj-avalanche-positive-2.webp";
import treasury from "@/assets/ads/wsj-avalanche-treasury.webp";
import inContext from "@/assets/ads/wsj-avalanche-in-context.webp";
import storyboard from "@/assets/ads/wsj-avalanche-treasury-storyboard.webp";
import sustainableAg from "@/assets/ads/wsj-avalanche-sustainable-ag.webp";
import seqSustainability from "@/assets/ads/wsj-avalanche-seq-sustainability.webp";
import seqPlanting from "@/assets/ads/wsj-avalanche-seq-planting.webp";
import seqTreasury from "@/assets/ads/wsj-avalanche-seq-treasury.webp";
import originalSequence from "@/assets/ads/wsj-avalanche-original-sequence.webp";
import sustainableBusiness from "@/assets/ads/wsj-avalanche-sustainable-business.webp";

export type DestinationId = "woe" | "mm" | "perspectives" | "treasury-now" | "brand-lp" | "tbd";

export type AvalancheSlot = { label: string; destination: DestinationId; next?: DestinationId };

export type AvalancheTheme = {
  id: string;
  number: number;
  name: string;
  theme: string;
  lob: string;
  banner: string;
  goLive: string;
  slots: [AvalancheSlot, AvalancheSlot, AvalancheSlot, AvalancheSlot];
  /** Gallery creative id, when the unit was produced and is shown below. */
  creative?: string;
};

export type AvalancheCreative = {
  id: string;
  src: string;
  width: number;
  height: number;
  title: string;
  caption: string;
  alt: string;
  /** Animated first-frame sequence, shown as a wide strip. */
  sequence?: boolean;
  /** Spans the full row of the sequence strip. */
  full?: boolean;
};

export const avalanche = {
  eyebrow: "High-impact media · FY21 – FY23",
  title: "Custom avalanche units: six themes, one premium stack.",
  copy:
    "Always-on social kept the buying group warm. For high-visibility moments we bought WSJ custom avalanche units, a 300×600 stack that pairs a brand frame with three content tiles. Each tile sends readers to owned content, and the brand frame closes with “Connect with us.” We rotated six themes on six-week runs and reused the same designs as Forbes BrandVoice banners.",

  audience: {
    heading: "Business decision makers are…",
    cards: [
      {
        title: "Thinking green",
        copy: "Sustainability is the future of business, an unmatched opportunity for innovation and long-term value.",
        stats: [{ value: "94%", label: "of business leaders have integrated sustainability into strategic planning" }],
      },
      {
        title: "Focused on diversity",
        copy: "The challenges of 2020 shone a light on systemic racism, renewing focus on diversity.",
        stats: [{ value: "1,600+", label: "CEOs and presidents have pledged to support a more inclusive workplace" }],
      },
      {
        title: "Relying on partners",
        copy: "More than ever, decision makers want credible, trusted partners to stay informed in their industry.",
        stats: [
          { value: "40%", label: "of C-level finance execs and banking BDMs are reached via Forbes" },
          { value: "100%", label: "of business decision makers have taken action on WSJ" },
        ],
      },
    ],
  },

  blend: {
    heading: "High-touch blend for C-suite champions and decision makers: FY20’s wins scaled into FY21–FY23 with Forbes, WSJ/Barron’s and Business Insider.",
    steps: [
      { title: "Always-on design", copy: "Consistent, refreshed coverage of Bank of the West content all year." },
      {
        title: "High-visibility moments",
        copy: "Sustainable-finance and diversity expertise in Forbes, WSJ and Business Insider: trusted, premium editorial the audience reads daily.",
        highlight: true,
      },
      { title: "Multi-dimensional approach", copy: "Evergreen presence plus premium placements for extensive coverage of the key audience." },
    ],
  },

  destinations: [
    { id: "woe", label: "What on Earth page" },
    { id: "mm", label: "Means & Matters content hub" },
    { id: "perspectives", label: "Perspectives hub" },
    { id: "treasury-now", label: "TreasuryNow page" },
    { id: "brand-lp", label: "Brand landing page" },
    { id: "tbd", label: "Brand ad (Most Performance Driven)" },
  ] satisfies { id: DestinationId; label: string }[],

  slotHeadings: ["Brand frame", "Content tile 1", "Content tile 2", "Content tile 3"],

  themes: [
    {
      id: "positive-1",
      number: 1,
      name: "Positive Banking",
      theme: "Sustainable finance",
      lob: "SME / CCB",
      banner: "Banner 1",
      goLive: "",
      creative: "positive-1",
      slots: [
        { label: "Cigarettes / Windmills", destination: "woe" },
        { label: "What on Earth B2B video", destination: "mm" },
        { label: "Playing with Paint", destination: "mm" },
        { label: "Four reasons B Corps…", destination: "mm" },
      ],
    },
    {
      id: "positive-2",
      number: 2,
      name: "Positive Banking",
      theme: "Climate risk",
      lob: "SME / CCB",
      banner: "Banner 2",
      goLive: "",
      creative: "positive-2",
      slots: [
        { label: "Cigarettes / Windmills", destination: "woe" },
        { label: "What on Earth B2B video", destination: "mm" },
        { label: "Executive byline: “We can’t solve the climate crisis without banks”", destination: "perspectives" },
        { label: "Climate risk infographic", destination: "mm" },
      ],
    },
    {
      id: "treasury",
      number: 3,
      name: "Treasury Solutions",
      theme: "Treasury management",
      lob: "CCB",
      banner: "Banner 3",
      goLive: "",
      creative: "treasury",
      slots: [
        { label: "Treasury solutions built for the new normal", destination: "treasury-now" },
        { label: "CFO journeys", destination: "perspectives" },
        { label: "Journeys to treasury", destination: "perspectives" },
        { label: "Banking without borders", destination: "perspectives" },
      ],
    },
    {
      id: "sustainable-business",
      number: 4,
      name: "Sustainable Business",
      theme: "Diverse, purpose-led owners",
      lob: "SME / CCB",
      banner: "Banner 4",
      goLive: "",
      creative: "sustainable-business",
      slots: [
        { label: "Brand ad", destination: "tbd", next: "brand-lp" },
        { label: "Podcast series", destination: "mm" },
        { label: "Woman-founder profile", destination: "mm" },
        { label: "Community hospital profile", destination: "mm" },
      ],
    },
    {
      id: "sustainable-ag",
      number: 5,
      name: "Sustainable Agriculture",
      theme: "Food & agri",
      lob: "SME / CCB",
      banner: "Banner 5",
      goLive: "",
      creative: "sustainable-ag",
      slots: [
        { label: "Sustainability is our business / Planting the seeds for sustainable agriculture", destination: "brand-lp" },
        { label: "Regenerative agriculture: soil advocacy comes of age", destination: "mm" },
        { label: "6 ways sustainability is reshaping the business of food", destination: "mm" },
        { label: "A techie rethinks the salad model", destination: "mm" },
      ],
    },
    {
      id: "treasury-climate",
      number: 6,
      name: "Treasury × Climate",
      theme: "Climate risk meets treasury",
      lob: "CCB",
      banner: "Banner 6 · revised",
      goLive: "",
      creative: "sustainable-business",
      slots: [
        { label: "Treasury solutions built for the new normal", destination: "treasury-now" },
        { label: "The climate crisis can’t be solved without banks", destination: "perspectives" },
        { label: "Remote work is here to stay. Is treasury prepared?", destination: "perspectives" },
        { label: "6 factors transforming treasury management", destination: "perspectives" },
      ],
    },
  ] satisfies AvalancheTheme[],

  specs: [
    { value: "300×600 + 300×250", label: "WSJ avalanche sizes, with two extra back frames" },
    { value: "6 weeks", label: "run period per theme" },
    { value: "5 banner designs", label: "carrying 6 themes" },
    { value: "4 sizes", label: "reused on Forbes BrandVoice: 970×250, 300×600, 300×250, 320×50" },
  ],

  storyboard: {
    src: storyboard,
    width: 1880,
    height: 250,
    heading: "Introducing TreasuryNow, reinforced with brand (animated series)",
    copy:
      "Rather than commission a new treasury design, we resized an existing animated 300×250 to the 300×600 avalanche:",
    quote: "“A new treasury platform so smart… it cuts the learning curve.”",
    alt: "Six animation frames: “A new treasury platform so smart”, a rising and falling curve, “It cuts the learning curve” with scissors, the Bank of the West logo, and an end frame reading “See how we’re transforming treasury management. Learn more.”",
  },

  forbes: {
    heading: "Media story: the same designs on Forbes BrandVoice",
    stats: [
      { value: "~2.8M", label: "estimated impressions" },
      { value: "Jan to Dec", label: "monitored & performing annual flights" },
      { value: "100%", label: "share of voice on Bank of the West stories" },
      { value: "73%", label: "Return & Engaged MQA and linked MQBG Contacts" },
    ],
    ideas: [
      "Three key articles over six months (one per two-month flight) in one native destination on Forbes.com.",
      "Brand creative drives readers to Bank of the West’s chosen digital destination.",
      "Our content lives alongside Forbes.com editorial flow.",
    ],
    targeting: ["CCB ABM list", "SME ABM list", "Sustainability ABM list", "Third-party: C-suites in finance and BDMs in banking"],
    benchmark: "Page views, retargeted visitors, return & engaged frequency, referrals from ABM journey, total engaged time, search referrals",
    flow: {
      entries: ["Article stream (targeted)", "Search", "Native in-stream module", "Forbes.com brand homepage"],
      hub: "Bank of the West content on Forbes.com",
      exit: "Ad unit drives to Bank of the West’s landing page or homepage",
    },
    schedule: [
      { month: "1", story: "Executive byline: the greening of banks", creative: "What on Earth (cigarette / windmill)" },
      { month: "2", story: "Treasury solutions content", creative: "Avalanche Banner 3 design" },
      { month: "3", story: "Profile of a woman entrepreneur", creative: "Avalanche Banner 4 design" },
    ],
  },

  creatives: [
    {
      id: "positive-1",
      src: positive1,
      width: 600,
      height: 1100,
      title: "Banner 1 · Positive Banking",
      caption: "What on Earth video, B Corps, Playing with Paint",
      alt: "WSJ avalanche unit: “What on Earth is your company’s bank financing? Watch the video”, “Four reasons B Corps are the business model of the moment. Read the article”, Bank of the West brand frame “Learn about what we do and don’t finance. Connect with us”, and “Playing with paint to save the planet. Read the article.”",
    },
    {
      id: "positive-2",
      src: positive2,
      width: 600,
      height: 1100,
      title: "Banner 2 · Positive Banking, alt back frame",
      caption: "What on Earth video, executive byline, climate infographic",
      alt: "WSJ avalanche unit: “What on Earth is your company’s bank financing? Watch the video”, “We can’t solve the climate crisis without banks. Read the article”, brand frame “Learn about what we do and don’t finance”, and “How climate change is costing your company. See infographic.”",
    },
    {
      id: "treasury",
      src: treasury,
      width: 600,
      height: 1100,
      title: "Banner 3 · Treasury Solutions",
      caption: "Insights, remote-work article, treasury trends quiz",
      alt: "WSJ avalanche unit: “Treasury consolidation. Treasury on demand. Find the right path for you. Discover insights”, “Remote work is here to stay. Is treasury prepared? Read article”, brand frame “Treasury solutions built for the new normal. Connect with us”, and “Are you navigating emerging treasury trends? Take the quiz.”",
    },
    {
      id: "sustainable-business",
      src: sustainableBusiness,
      width: 600,
      height: 1100,
      title: "Banner 4 · Sustainable Business",
      caption: "Climate crisis, remote work, 6 factors transforming treasury; a later revision promoted the 6 factors to an infographic tile",
      alt: "WSJ avalanche unit: “The climate crisis can’t be solved without banks. Find out why. Discover insights”, “Remote work is here to stay. Is treasury prepared? Read article”, brand frame “Treasury solutions built for the new normal. Learn more”, and “Do you know the 6 factors transforming treasury management? Read article.”",
    },
    {
      id: "sustainable-ag",
      src: sustainableAg,
      width: 600,
      height: 1100,
      title: "Banner 5 · Sustainable Agriculture",
      caption: "Regenerative agriculture, the business of food, rethinking the salad model",
      alt: "WSJ avalanche unit: “Regenerative agriculture: soil advocacy comes of age. Read article”, “6 ways sustainability is reshaping the business of food. Read article”, brand frame “Sustainability is our business. Learn more”, and “A techie rethinks the salad model. Read article.”",
    },
    {
      id: "in-context",
      src: inContext,
      width: 1200,
      height: 1091,
      title: "In context on WSJ.com",
      caption: "Placement mock beside a WSJ Logistics Report article",
      alt: "Mock of a Wall Street Journal Logistics Report article page with the Positive Banking avalanche unit in the right rail.",
    },
    {
      id: "seq-original",
      src: originalSequence,
      width: 1800,
      height: 616,
      title: "Original ad sequence · Cigarettes / Windmills → What on Earth",
      caption: "The brand animation the avalanche grew from: “When your business puts its money in the bank… it doesn’t just sit there. What on earth is your bank financing? Learn about what we do and don’t finance.” Shown beside the native avalanche reveal it fed.",
      alt: "Four animated brand frames: a cigarette with “When your business puts its money in the bank”, the cigarette with “It doesn’t just sit there”, a wind turbine with “What on earth is your bank financing?”, and the Bank of the West logo with “Learn about what we do and don’t finance. Connect with us.” A fifth panel shows the native avalanche with What on Earth video, B Corps and Playing with Paint stories around the brand frame.",
      sequence: true,
      full: true,
    },
    {
      id: "seq-treasury",
      src: seqTreasury,
      width: 1242,
      height: 550,
      title: "Treasury Solutions · animated reveal",
      caption: "WSJ Avalanche #2, first-frame sequence: “Treasury solutions built for the new normal”",
      alt: "Four animation frames: a green frame draws in, then “Treasury solutions built for the new normal” types in, ending with a Connect with us button.",
      sequence: true,
    },
    {
      id: "seq-sustainability",
      src: seqSustainability,
      width: 1242,
      height: 550,
      title: "Sustainability is our business · animated reveal",
      caption: "WSJ Avalanche #3, first-frame sequence ending on Learn more",
      alt: "Four animation frames: a green frame draws in, then “Sustainability is our business” types in, ending with a Learn more button.",
      sequence: true,
    },
    {
      id: "seq-planting",
      src: seqPlanting,
      width: 1242,
      height: 550,
      title: "Planting the seeds · animated reveal",
      caption: "WSJ Avalanche #3 alternate, ending on Connect with us",
      alt: "Four animation frames: a green frame draws in, then “Planting the seeds for sustainable agriculture” types in, ending with a Connect with us button.",
      sequence: true,
    },
  ] satisfies AvalancheCreative[],

  source: "FY21 B2B Plan & Banner Needs, High Impact track (Forbes & WSJ); WSJ Digital Avalanche production files and reveal decks.",
};
