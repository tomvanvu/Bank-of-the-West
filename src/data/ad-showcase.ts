import forbesBrandvoice from "@/assets/ads/forbes-brandvoice.webp";
import forbesHalfPage from "@/assets/ads/forbes-half-page.webp";
import forbesLeaderboard from "@/assets/ads/forbes-leaderboard.webp";
import adc4bAnyDepositVideo from "@/assets/ads/adc4b-any-deposit-video.webp";
import adc4bApplyIn10Minutes from "@/assets/ads/adc4b-apply-in-10-minutes.webp";
import adc4bApplyInMinutesVideo from "@/assets/ads/adc4b-apply-in-minutes-video.webp";
import adc4bCheckingInMinutes from "@/assets/ads/adc4b-checking-in-minutes.webp";
import adc4bNoMinimumBalance from "@/assets/ads/adc4b-no-minimum-balance.webp";
import adc4bWatchYourBusiness from "@/assets/ads/adc4b-watch-your-business.webp";
import msGetFundedFast from "@/assets/ads/ms-get-funded-fast.webp";
import msSellItTodayGetPaid from "@/assets/ads/ms-sell-it-today-get-paid.webp";
import msSellItTodayVideo from "@/assets/ads/ms-sell-it-today-video.webp";
import wmgLegacyFeed from "@/assets/ads/wmg-legacy-feed.webp";
import wmgLegacyInstagram from "@/assets/ads/wmg-legacy-instagram.webp";
import wmgLegacyLinkedin from "@/assets/ads/wmg-legacy-linkedin.webp";
import wmgLegacyStory from "@/assets/ads/wmg-legacy-story.webp";
import wmgSixQuestionsFeedA from "@/assets/ads/wmg-six-questions-feed-a.webp";
import wmgSixQuestionsFeedB from "@/assets/ads/wmg-six-questions-feed-b.webp";
import wmgSixQuestionsInstagram from "@/assets/ads/wmg-six-questions-instagram.webp";
import wmgSixQuestionsStory from "@/assets/ads/wmg-six-questions-story.webp";

export type AdSegmentId = "upmarket" | "mid-market" | "smb";

export type AdSegment = {
  id: AdSegmentId;
  label: string;
  program: string;
  audience: string;
  channels: string;
  stats: { value: string; label: string }[];
  source: string;
};

export type Ad = {
  id: string;
  segment: AdSegmentId;
  src: string;
  width: number;
  height: number;
  /** Campaign or content theme the creative belongs to. */
  campaign: string;
  headline: string;
  platform: string;
  format: string;
  flight: string;
  /** What the wrap-up reporting said about this creative or ad type. */
  insight?: string;
  alt: string;
};

export const adShowcase = {
  eyebrow: "Paid media in market",
  title: "One message architecture, three buying motions.",
  copy:
    "A sampling of the social, native and display ads behind the program. Each segment got its own offer, channel " +
    "mix and proof: treasury thought leadership for upmarket buying committees, advisor-led wealth content for " +
    "mid-market owners and executives, and fast, low-risk offers for small businesses.",
  segments: [
    {
      id: "upmarket",
      label: "Upmarket",
      program: "Commercial & Corporate Banking (CCB) · TreasuryNow",
      audience: "Treasurers, CFOs and finance leaders at targeted ABM accounts.",
      channels: "Forbes BrandVoice · display · LinkedIn",
      stats: [
        { value: "4.2K", label: "targeted accounts visited" },
        { value: "1.6K", label: "engaged accounts" },
        { value: "25.6K", label: "return & engaged potential decision makers" },
      ],
      source: "FY23 B2B/CCB Content AMP, CCB & SME targeted accounts",
    },
    {
      id: "mid-market",
      label: "Mid-market",
      program: "Wealth Management (WMG) · business owners & executives",
      audience: "High-net-worth owners, entrepreneurs and SME/CCB ABM lists, retargeted with content.",
      channels: "Meta · Instagram · LinkedIn · Bidtellect native",
      stats: [
        { value: "$101.8K", label: "committed social & native, Feb – Jul" },
        { value: "55 / 20 / 25", label: "% Meta / LinkedIn / Bidtellect" },
        { value: "A/B", label: "copy versions in every flight" },
      ],
      source: "FY23 WMG Wealth Content Amplification calendar",
    },
    {
      id: "smb",
      label: "SMB",
      program: "Small business (FY22 SME) · Merchant Services & business checking",
      audience: "Small-business owners in market, with life-event and custom-intent signals.",
      channels: "Meta · Instagram · Google Discovery · Search",
      stats: [
        { value: "3,383", label: "Merchant Services lead forms vs. a goal of 886" },
        { value: "$1,189", label: "cost per checking account open vs. $1,750 goal" },
        { value: "4", label: "optimized flight phases, Feb – Dec 2022" },
      ],
      source: "FY22 SME Phase 1 – 3 wrap-up report",
    },
  ] satisfies AdSegment[] as AdSegment[],
  ads: [
    {
      id: "forbes-brandvoice",
      segment: "upmarket",
      src: forbesBrandvoice,
      width: 1200,
      height: 1010,
      campaign: "Treasury thought leadership",
      headline: "COVID-19’s Transformative Impact On Treasury",
      platform: "Forbes BrandVoice",
      format: "Sponsored article + display takeover",
      flight: "Aug 2021",
      insight: "Bylined insight on treasury centralization and treasury on demand, wrapped in matching display units.",
      alt: "Forbes BrandVoice article by Bank of the West, COVID-19’s Transformative Impact On Treasury, with Bank of the West treasury display ads in the leaderboard and sidebar.",
    },
    {
      id: "forbes-leaderboard",
      segment: "upmarket",
      src: forbesLeaderboard,
      width: 1456,
      height: 377,
      campaign: "Treasury thought leadership",
      headline: "Gain expert insight into today’s treasury trends.",
      platform: "Forbes",
      format: "Display · leaderboard",
      flight: "Aug 2021",
      alt: "Bank of the West leaderboard ad: Gain expert insight into today’s treasury trends, with an aerial photo of a curving bridge and an Explore Now button.",
    },
    {
      id: "forbes-half-page",
      segment: "upmarket",
      src: forbesHalfPage,
      width: 540,
      height: 1080,
      campaign: "Treasury thought leadership",
      headline: "Gain expert insight into today’s treasury trends.",
      platform: "Forbes",
      format: "Display · half-page",
      flight: "Aug 2021",
      alt: "Bank of the West half-page ad: Gain expert insight into today’s treasury trends, over a bridge photo, with an Explore Now button.",
    },
    {
      id: "wmg-six-questions-feed-a",
      segment: "mid-market",
      src: wmgSixQuestionsFeedA,
      width: 385,
      height: 673,
      campaign: "Wealth planning · Feb flight",
      headline: "6 Questions About Wealth Planning to Ask Your Advisor",
      platform: "Facebook",
      format: "Feed · version A",
      flight: "Feb 2023",
      insight: "Version A leads with the advisor checklist; version B opens with “It’s time to start talking about money.”",
      alt: "Bank of the West Facebook ad, version A: Ask your financial advisor these six questions, with an illustration of a couple meeting an advisor.",
    },
    {
      id: "wmg-six-questions-feed-b",
      segment: "mid-market",
      src: wmgSixQuestionsFeedB,
      width: 382,
      height: 672,
      campaign: "Wealth planning · Feb flight",
      headline: "6 Questions About Wealth Planning to Ask Your Advisor",
      platform: "Facebook",
      format: "Feed · version B",
      flight: "Feb 2023",
      alt: "Bank of the West Facebook ad, version B: It’s time to start talking about money, with an illustration of a couple meeting an advisor.",
    },
    {
      id: "wmg-six-questions-instagram",
      segment: "mid-market",
      src: wmgSixQuestionsInstagram,
      width: 385,
      height: 673,
      campaign: "Wealth planning · Feb flight",
      headline: "6 Questions About Wealth Planning to Ask Your Advisor",
      platform: "Instagram",
      format: "Feed",
      flight: "Feb 2023",
      alt: "Bank of the West Instagram feed ad: 6 Questions About Wealth Planning to Ask Your Advisor.",
    },
    {
      id: "wmg-six-questions-story",
      segment: "mid-market",
      src: wmgSixQuestionsStory,
      width: 475,
      height: 830,
      campaign: "Wealth planning · Feb flight",
      headline: "6 Questions About Wealth Planning to Ask Your Advisor",
      platform: "Instagram",
      format: "Story · swipe up",
      flight: "Feb 2023",
      alt: "Bank of the West Instagram Story ad: 6 Questions About Wealth Planning to Ask Your Advisor, with a Swipe Up prompt.",
    },
    {
      id: "wmg-legacy-feed",
      segment: "mid-market",
      src: wmgLegacyFeed,
      width: 338,
      height: 613,
      campaign: "Legacy planning · Mar flight",
      headline: "How to Overcome Family Conflict in Legacy Planning",
      platform: "Facebook",
      format: "Feed",
      flight: "Mar 2023",
      insight: "Written for family-business owners: five strategies for overcoming conflict in legacy planning.",
      alt: "Bank of the West Facebook ad: How to Overcome Family Conflict in Legacy Planning, with a collage of a multigenerational family.",
    },
    {
      id: "wmg-legacy-instagram",
      segment: "mid-market",
      src: wmgLegacyInstagram,
      width: 357,
      height: 626,
      campaign: "Legacy planning · Mar flight",
      headline: "How to Overcome Family Conflict in Legacy Planning",
      platform: "Instagram",
      format: "Feed",
      flight: "Mar 2023",
      alt: "Bank of the West Instagram feed ad: How to Overcome Family Conflict in Legacy Planning.",
    },
    {
      id: "wmg-legacy-story",
      segment: "mid-market",
      src: wmgLegacyStory,
      width: 345,
      height: 614,
      campaign: "Legacy planning · Mar flight",
      headline: "How to Overcome Family Conflict in Legacy Planning",
      platform: "Instagram",
      format: "Story",
      flight: "Mar 2023",
      alt: "Bank of the West Instagram Story ad: How to Overcome Family Conflict in Legacy Planning, with a Learn More button.",
    },
    {
      id: "wmg-legacy-linkedin",
      segment: "mid-market",
      src: wmgLegacyLinkedin,
      width: 397,
      height: 614,
      campaign: "Legacy planning · Mar flight",
      headline: "How to Overcome Family Conflict in Legacy Planning",
      platform: "LinkedIn",
      format: "Sponsored content",
      flight: "Mar 2023",
      alt: "Bank of the West LinkedIn sponsored post: 5 ways to secure your family business legacy, How to Overcome Family Conflict in Legacy Planning.",
    },
    {
      id: "ms-get-funded-fast",
      segment: "smb",
      src: msGetFundedFast,
      width: 321,
      height: 319,
      campaign: "Merchant Services",
      headline: "Get Funded Fast. Same-day funding on weekdays at no extra cost.",
      platform: "Meta",
      format: "Static",
      flight: "FY22",
      insight: "Static was the conversion driver: 95% of Phase 3 Meta spend, with the highest lead volume and efficiency.",
      alt: "Bank of the West Merchant Services ad: a hand holding a green shopping bag reading Get Funded Fast, same-day funding on weekdays at no extra cost.",
    },
    {
      id: "ms-sell-it-today-video",
      segment: "smb",
      src: msSellItTodayVideo,
      width: 310,
      height: 318,
      campaign: "Merchant Services",
      headline: "Sell It Today.",
      platform: "Meta",
      format: "Video",
      flight: "FY22",
      alt: "Bank of the West Merchant Services video ad: a green shopping bag reading Sell It Today.",
    },
    {
      id: "ms-sell-it-today-get-paid",
      segment: "smb",
      src: msSellItTodayGetPaid,
      width: 323,
      height: 334,
      campaign: "Merchant Services",
      headline: "Sell It Today. Get Paid Today.",
      platform: "Google Discovery",
      format: "Static",
      flight: "FY22",
      alt: "Bank of the West Merchant Services ad: a card tapping a green bag reading Sell It Today, Get Paid Today.",
    },
    {
      id: "adc4b-apply-in-10-minutes",
      segment: "smb",
      src: adc4bApplyIn10Minutes,
      width: 332,
      height: 338,
      campaign: "Business checking · Features Focus",
      headline: "No Minimum Balance Required. Apply in about 10 minutes.",
      platform: "Meta",
      format: "Static",
      flight: "FY22 Phase 2 – 3",
      insight: "Phase 3’s top converter on Meta: 33 account opens at an $825 cost per open, 68% better than the next ad type.",
      alt: "Bank of the West business checking ad: No Minimum Balance Required, Apply in about 10 minutes.",
    },
    {
      id: "adc4b-checking-in-minutes",
      segment: "smb",
      src: adc4bCheckingInMinutes,
      width: 330,
      height: 330,
      campaign: "Business checking · Easy Online",
      headline: "Business Checking in Minutes. Easy application, immediate account access.",
      platform: "Google Discovery",
      format: "Static",
      flight: "FY22 Phase 2 – 3",
      alt: "Bank of the West business checking ad: a phone outline reading Business Checking in Minutes, easy application, immediate account access.",
    },
    {
      id: "adc4b-apply-in-minutes-video",
      segment: "smb",
      src: adc4bApplyInMinutesVideo,
      width: 321,
      height: 323,
      campaign: "Business checking · Easy Online",
      headline: "Apply for Business Checking in Minutes.",
      platform: "Meta",
      format: "Video",
      flight: "FY22 Phase 2 – 3",
      alt: "Bank of the West business checking video ad: a phone outline reading Apply for Business Checking in Minutes.",
    },
    {
      id: "adc4b-no-minimum-balance",
      segment: "smb",
      src: adc4bNoMinimumBalance,
      width: 319,
      height: 323,
      campaign: "Business checking",
      headline: "No Minimum Balance Business Checking.",
      platform: "Meta",
      format: "Static",
      flight: "FY22 Phase 1",
      insight: "Phase 1’s static ad took 60% of spend and drove the most lead-form completes at the best cost.",
      alt: "Bank of the West ad: No Minimum Balance Business Checking, in green type inside a green frame.",
    },
    {
      id: "adc4b-any-deposit-video",
      segment: "smb",
      src: adc4bAnyDepositVideo,
      width: 322,
      height: 321,
      campaign: "Business checking",
      headline: "Any Deposit Checking for Business.",
      platform: "Meta",
      format: "Video",
      flight: "FY22 Phase 1",
      alt: "Bank of the West video ad: Any Deposit Checking for Business, white type on green.",
    },
    {
      id: "adc4b-watch-your-business",
      segment: "smb",
      src: adc4bWatchYourBusiness,
      width: 327,
      height: 330,
      campaign: "Business checking",
      headline: "Watch Your Business, Not Your Balance.",
      platform: "Google Discovery",
      format: "Static",
      flight: "FY22 Phase 1",
      alt: "Bank of the West ad: a dog walker with several dogs beside the line Watch Your Business, Not Your Balance.",
    },
  ] satisfies Ad[] as Ad[],
};
