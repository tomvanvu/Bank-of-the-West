import avCeoPay from "@/assets/ads/wsj-eco-avalanche-ceo-pay.webp";
import avOpinion from "@/assets/ads/wsj-eco-avalanche-opinion.webp";
import avWarehouse from "@/assets/ads/wsj-eco-avalanche-warehouse.webp";
import avTablet from "@/assets/ads/wsj-eco-avalanche-tablet.webp";
import rosCigarette from "@/assets/ads/wsj-eco-ros-cigarette.webp";
import rosClimateCrisis from "@/assets/ads/wsj-eco-ros-climate-crisis.webp";
import rosClimatePledges from "@/assets/ads/wsj-eco-ros-climate-pledges.webp";
import nl0617 from "@/assets/ads/wsj-eco-newsletter-0617.webp";
import nl0708 from "@/assets/ads/wsj-eco-newsletter-0708.webp";
import nl0722 from "@/assets/ads/wsj-eco-newsletter-0722.webp";
import lpChangingWorld from "@/assets/ads/wsj-eco-landing-changing-world.webp";
import lpCcbPerspectives from "@/assets/ads/wsj-eco-landing-ccb-perspectives.webp";

export type EcoCategoryId = "avalanche" | "ros" | "newsletter" | "landing";

export type EcoCategory = {
  id: EcoCategoryId;
  label: string;
  role: string;
  copy: string;
  specs: string;
};

export type EcoSample = {
  id: string;
  category: EcoCategoryId;
  src: string;
  width: number;
  height: number;
  title: string;
  meta: string;
  alt: string;
};

export const wsjEcosystem = {
  eyebrow: "WSJ | Barron’s Group sponsored media & content ecosystem · 2021–2023",
  title: "Surround the reader: four WSJ touchpoints, one Bank of the West destination.",
  copy:
    "The B2B campaign ran across the WSJ | Barron’s Group network. Custom avalanche units followed ABM audiences and retargeted Bank of the West visitors across WSJ.com and its ecosystem sites. A run-of-site buyout owned WSJ Pro Sustainable Business, and sponsorship of the WSJ newsletter reached readers in their inbox. Every touchpoint sent readers to Bank of the West landing pages.",
  flight: "Jun 1 – Dec 31, 2021",
  categories: [
    {
      id: "avalanche",
      label: "Avalanche ad units",
      role: "Reach",
      copy: "Custom 300×600 avalanche units served to ABM segments (sustainability, CCB and SME lists; CEOs, C-suite, boards, senior decision makers, entrepreneurs and opinion leaders) beside WSJ business news, on desktop and mobile.",
      specs: "300×600 · WSJDN Global audience targeting",
    },
    {
      id: "ros",
      label: "WSJ Pro Sustainable Business ROS buyout",
      role: "Context",
      copy: "Run-of-site buyout of WSJ Pro Sustainable Business, so Bank of the West owned the ad space beside ESG and climate-finance coverage. Creative was refreshed in July and August.",
      specs: "300×600 + 300×250 · rotating brand creative",
    },
    {
      id: "newsletter",
      label: "WSJ Pro Sustainable Business newsletter",
      role: "Frequency",
      copy: "Newsletter buyout put the “Learn about what we do and don’t finance” unit in the WSJ Pro Sustainable Business newsletter, issue after issue, from June through July.",
      specs: "300×250 · 6/3, 6/17, 6/24, 7/8, 7/22 issues",
    },
    {
      id: "landing",
      label: "Bank of the West landing pages",
      role: "Destination",
      copy: "Every unit led to owned pages: the brand page (“We are the bank for a changing world”) and Commercial Banking Perspectives, where climate and treasury articles continued the story.",
      specs: "Brand landing page · Commercial Banking Perspectives",
    },
  ] satisfies EcoCategory[],
  samples: [
    {
      id: "av-ceo-pay",
      category: "avalanche",
      src: avCeoPay,
      width: 1600,
      height: 781,
      title: "Avalanche beside “CEO Pay Increasingly Tied to Diversity Goals”",
      meta: "Custom ABM · Sustainability / CEO, C-suite, board · 300×600 July creative",
      alt: "WSJ.com business article, CEO Pay Increasingly Tied to Diversity Goals, with the Bank of the West avalanche unit in the right rail.",
    },
    {
      id: "av-opinion",
      category: "avalanche",
      src: avOpinion,
      width: 1600,
      height: 781,
      title: "Avalanche on WSJ Opinion, “A New National Climate Army”",
      meta: "Custom ABM · CCB / senior decision makers, entrepreneurs, opinion leaders · 300×600",
      alt: "WSJ Opinion page, A New National Climate Army, with protesters holding Civilian Climate Corps signs and the Bank of the West avalanche unit in the right rail.",
    },
    {
      id: "av-warehouse",
      category: "avalanche",
      src: avWarehouse,
      width: 1600,
      height: 781,
      title: "Avalanche beside “Warehouse Operators Turn to Wearable Technology”",
      meta: "Custom ABM · SME / CEO, C-suite, board · 300×600 July creative",
      alt: "WSJ Logistics Report article about warehouse wearable technology with the Bank of the West avalanche unit in the right rail.",
    },
    {
      id: "av-tablet",
      category: "avalanche",
      src: avTablet,
      width: 1018,
      height: 757,
      title: "Avalanche on mobile and tablet",
      meta: "C-suite, senior decision makers, board · 300×600 mobile",
      alt: "Tablet showing a WSJ article on container shipping prices with the Bank of the West avalanche unit in the content well.",
    },
    {
      id: "ros-cigarette",
      category: "ros",
      src: rosCigarette,
      width: 1600,
      height: 781,
      title: "“When your business puts its money in the bank” owning the rail",
      meta: "ROS buyout · 300×600 · launch creative",
      alt: "WSJ Pro Sustainable Business homepage with the Bank of the West 300×600 cigarette ad, When your business puts its money in the bank.",
    },
    {
      id: "ros-climate-crisis",
      category: "ros",
      src: rosClimateCrisis,
      width: 1600,
      height: 781,
      title: "“We can’t solve the climate crisis without banks”",
      meta: "ROS buyout · 300×250 · updated creative, July",
      alt: "WSJ Pro Sustainable Business homepage with the Bank of the West 300×250 ad, We Can’t Solve the Climate Crisis Without Banks, beside a story on Natura’s sustainability goals.",
    },
    {
      id: "ros-climate-pledges",
      category: "ros",
      src: rosClimatePledges,
      width: 1271,
      height: 915,
      title: "“Climate pledges are step one for global banks. Here’s step two.”",
      meta: "ROS buyout · 300×600 · updated creative, August",
      alt: "WSJ Pro Sustainable Business page with the Bank of the West 300×600 ad, Climate Pledges Are Step One for Global Banks. Here’s Step Two.",
    },
    {
      id: "nl-0617",
      category: "newsletter",
      src: nl0617,
      width: 1600,
      height: 884,
      title: "Issue of June 17: “Water Worries”",
      meta: "Newsletter buyout · 300×250 in-body unit",
      alt: "WSJ Pro Sustainable Business newsletter, Water Worries: The ESG Investment Dilemma, beside the in-newsletter Bank of the West Learn about what we do and don’t finance unit.",
    },
    {
      id: "nl-0708",
      category: "newsletter",
      src: nl0708,
      width: 1600,
      height: 800,
      title: "Issue of July 8: “Kroger Finds Favor With Anti-Deforestation Plan”",
      meta: "Newsletter buyout · 300×250 in-body unit",
      alt: "WSJ Pro Sustainable Business newsletter on Kroger’s anti-deforestation plan, beside the Bank of the West newsletter ad.",
    },
    {
      id: "nl-0722",
      category: "newsletter",
      src: nl0722,
      width: 1600,
      height: 800,
      title: "Issue of July 22: “The Future of Agtech Investing”",
      meta: "Newsletter buyout · 300×250 in-body unit",
      alt: "WSJ Pro Sustainable Business newsletter on agtech investing and the EU climate plan, beside the Bank of the West newsletter ad.",
    },
    {
      id: "lp-changing-world",
      category: "landing",
      src: lpChangingWorld,
      width: 1460,
      height: 1219,
      title: "Brand landing page: “We are the bank for a changing world”",
      meta: "Sustainable, Diverse, Global proof points",
      alt: "Bank of the West landing page: We are the bank for a changing world. While the 4 largest U.S. banks finance 30% of all fossil fuel expansion globally, we’re fundamentally different. Columns: We are Sustainable, Diverse, Global.",
    },
    {
      id: "lp-ccb-perspectives",
      category: "landing",
      src: lpCcbPerspectives,
      width: 1600,
      height: 1211,
      title: "Commercial Banking Perspectives article page",
      meta: "“Climate Pledges Are Step One for Global Banks. Here’s Step Two.”",
      alt: "Bank of the West Commercial Banking Perspectives page featuring the article Climate Pledges Are Step One for Global Banks. Here’s Step Two., with a let’s connect button.",
    },
  ] satisfies EcoSample[],
  source: "WSJ | Barron’s Group, Bank of the West 2021 B2B digital campaign screenshots, Jun 1 – Dec 31, 2021.",
};
