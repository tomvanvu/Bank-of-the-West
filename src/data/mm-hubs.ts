import cfosThumb from "@/assets/ads/mm-hub-cfos-treasurers-thumb.webp";
import cfosFull from "@/assets/ads/mm-hub-cfos-treasurers.webp";
import finPerspThumb from "@/assets/ads/mm-hub-financial-perspectives-thumb.webp";
import finPerspFull from "@/assets/ads/mm-hub-financial-perspectives.webp";
import takingActionThumb from "@/assets/ads/mm-hub-taking-action-thumb.webp";
import takingActionFull from "@/assets/ads/mm-hub-taking-action.webp";
import entrepreneurshipThumb from "@/assets/ads/mm-hub-entrepreneurship-thumb.webp";
import entrepreneurshipFull from "@/assets/ads/mm-hub-entrepreneurship.webp";
import sustainableLivingThumb from "@/assets/ads/mm-hub-sustainable-living-thumb.webp";
import sustainableLivingFull from "@/assets/ads/mm-hub-sustainable-living.webp";
import investmentThumb from "@/assets/ads/mm-hub-investment-thumb.webp";
import investmentFull from "@/assets/ads/mm-hub-investment.webp";
import industriesThumb from "@/assets/ads/mm-hub-industries-thumb.webp";
import industriesFull from "@/assets/ads/mm-hub-industries.webp";
import sustBizThumb from "@/assets/ads/mm-hub-sustainable-business-thumb.webp";
import sustBizFull from "@/assets/ads/mm-hub-sustainable-business.webp";
import wibThumb from "@/assets/ads/mm-hub-women-in-business-thumb.webp";
import wibFull from "@/assets/ads/mm-hub-women-in-business.webp";

export type MmHub = {
  id: string;
  name: string;
  section: string;
  pillar: string;
  feature: string;
  thumb: string;
  full: string;
  fullWidth: number;
  fullHeight: number;
  alt: string;
};

/** Means & Matters category hubs. */
export const mmHubs = {
  label: "Where the pillars live · Means & Matters category hubs",
  copy:
    "Every ad, avalanche tile and partner post led to a category hub on Means & Matters, so readers landed on more of the same theme rather than a product page.",
  hubs: [
    {
      id: "cfos-treasurers",
      name: "CFOs and Treasurers",
      section: "Financial Perspectives",
      pillar: "Treasury built for the new normal",
      feature: "How the tech industry can shape ESG 2.0",
      thumb: cfosThumb,
      full: cfosFull,
      fullWidth: 1400,
      fullHeight: 2123,
      alt: "Means & Matters CFOs and Treasurers hub page with a featured article on how the tech industry can shape ESG 2.0 and a grid of treasury, payments and fraud articles.",
    },
    {
      id: "investment",
      name: "Investment",
      section: "Financial Perspectives",
      pillar: "Wealth for owners & executives",
      feature: "Your financial planning guide: 5 simple steps to secure your future",
      thumb: investmentThumb,
      full: investmentFull,
      fullWidth: 1400,
      fullHeight: 2443,
      alt: "Means & Matters Investment hub with a financial planning guide and articles on legacy planning, impact investing, ESG terms and philanthropic disaster relief.",
    },
    {
      id: "industries",
      name: "Industries",
      section: "Financial Perspectives",
      pillar: "Industry growth insight",
      feature: "Infographic: how millennials are shaping the wine business",
      thumb: industriesThumb,
      full: industriesFull,
      fullWidth: 1400,
      fullHeight: 2098,
      alt: "Means & Matters Industries hub featuring a wine-business infographic, with articles on agribusiness, dairy and energy, commercial real estate, urban mobility, solar and the CHIPS Act.",
    },
    {
      id: "financial-perspectives",
      name: "Financial Perspectives",
      section: "Top-level category",
      pillar: "Industry growth insight",
      feature: "The future of agribusiness: an interactive guide",
      thumb: finPerspThumb,
      full: finPerspFull,
      fullWidth: 1400,
      fullHeight: 3912,
      alt: "Means & Matters Financial Perspectives hub with sections for food & agribusiness, tech & innovation, real-time payments, the changing role of the treasurer and impact investing.",
    },
    {
      id: "sustainable-business",
      name: "Sustainable Business",
      section: "Top-level category",
      pillar: "Positive Banking",
      feature: "The 7 questions every purpose-driven company should ask their bank",
      thumb: sustBizThumb,
      full: sustBizFull,
      fullWidth: 1400,
      fullHeight: 3480,
      alt: "Means & Matters Sustainable Business hub with sections for climate risk, women in business, leading with purpose and podcasts.",
    },
    {
      id: "taking-action",
      name: "Consumers Taking Action",
      section: "Sustainable Living",
      pillar: "Positive Banking",
      feature: "What kind of consumer are you?",
      thumb: takingActionThumb,
      full: takingActionFull,
      fullWidth: 1400,
      fullHeight: 2372,
      alt: "Means & Matters Taking Action hub: What kind of consumer are you?, with articles on ocean advocacy, sustainable fashion, low-carbon travel and switching to a sustainable bank account.",
    },
    {
      id: "entrepreneurship",
      name: "Entrepreneurship",
      section: "Sustainable Business",
      pillar: "Women & diverse business owners",
      feature: "Podcast: lessons from a baker’s battle with long COVID",
      thumb: entrepreneurshipThumb,
      full: entrepreneurshipFull,
      fullWidth: 1400,
      fullHeight: 1841,
      alt: "Means & Matters Entrepreneurship hub with a podcast feature and articles on financing for women entrepreneurs, mission-driven marketing and growth strategies.",
    },
    {
      id: "women-in-business",
      name: "Women in Business",
      section: "Financial Perspectives",
      pillar: "Women & diverse business owners",
      feature: "An entrepreneur’s journey from law school to global manufacturing",
      thumb: wibThumb,
      full: wibFull,
      fullWidth: 1400,
      fullHeight: 3248,
      alt: "Means & Matters Women in Business hub with founder stories, podcasts, events and guides to capital and cash flow for women entrepreneurs.",
    },
    {
      id: "sustainable-living",
      name: "Sustainable Living",
      section: "Top-level category",
      pillar: "Positive Banking",
      feature: "Trees, humanity, and reaching for the light",
      thumb: sustainableLivingThumb,
      full: sustainableLivingFull,
      fullWidth: 1400,
      fullHeight: 4256,
      alt: "Means & Matters Sustainable Living hub with arts and culture stories and the Taking Action series.",
    },
  ] satisfies MmHub[],
};
