import { useId, type ComponentProps, type ReactNode } from "react";
import {
  Building2,
  ChartColumnIncreasing,
  ChartNoAxesColumnIncreasing,
  CircleDollarSign,
  FileText,
  Lightbulb,
  Megaphone,
  MousePointer2,
  Settings,
  TriangleAlert,
  Trophy,
  User,
  Users,
  type LucideIcon,
} from "lucide-react";

import { buyingCommittee as data } from "@/data/buying-committee";
import { cn } from "@/lib/utils";

/** Design canvas — every coordinate below is on this 1536 × 1024 grid. */
export const GRAPHIC_WIDTH = 1536;
export const GRAPHIC_HEIGHT = 1024;

/*
 * Dark palette derived from the site's oklch tokens (src/styles.css):
 * surfaces step up from --card, text uses --foreground / --muted-foreground,
 * and --primary is the accent. Role hues are tuned for contrast on dark gray
 * (all text pairs ≥ 4.5:1, most ≥ 8:1).
 */
const canvas = "#141516"; // oklch(19.5% .002 270) — --card
const panel = "#1c1d1e"; // oklch(23% .003 270)
const card = "#242527"; // oklch(26.5% .004 270)
const hairline = "#37383a"; // oklch(34% .004 270)
const ink = "#f4f5f6"; // oklch(97% .002 270) — --foreground
const body = "#cdced0"; // oklch(85% .004 270)
const muted = "#949598"; // oklch(67% .005 270) — --muted-foreground
const separator = "#68696c"; // oklch(52% .005 270)
const primary = "#85c4ff"; // oklch(80% .107 248) — --primary
const onAccent = "#040e1a"; // oklch(16% .03 250) — --primary-foreground
const role = {
  "decision-maker": { solid: "#63aaec", text: "#85c4ff" },
  influencer: { solid: "#46bba5", text: "#75dac4" },
  champion: { solid: "#a58de6", text: "#c2b1f8" },
} as const;

const triggerIcons: LucideIcon[] = [
  ChartNoAxesColumnIncreasing,
  Lightbulb,
  TriangleAlert,
  Settings,
  FileText,
  Users,
  CircleDollarSign,
  Users,
  MousePointer2,
];

const journeyColors = ["#1a3f66", "#145080", "#005451", "#4d397c", "#3b296b"];
const journeyStarts = [205, 452, 694, 930, 1180];
const journeyEnd = 1452;

type IconBadgeProps = { cx: number; cy: number; r?: number; fill: string; Icon: LucideIcon };

function IconBadge({ cx, cy, r = 32, fill, Icon }: IconBadgeProps) {
  const size = r * 1.05;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} />
      <circle cx={cx} cy={cy} r={r - 3} fill="none" stroke={onAccent} strokeOpacity={0.2} strokeWidth={1.5} />
      <Icon x={cx - size / 2} y={cy - size / 2} width={size} height={size} color={onAccent} strokeWidth={2.4} />
    </g>
  );
}

/** Renders " | " separators as lighter, thinner glyphs so they don't read as a capital I. */
function withSeparators(text: string): ReactNode {
  const parts = text.split(/\s*\|\s*/);
  if (parts.length === 1) return text;
  return parts.flatMap<ReactNode>((part, i) =>
    i === 0
      ? [part]
      : [
          <tspan key={`sep-${i}`} fill={separator} fontWeight={400} dx={6}>
            |
          </tspan>,
          <tspan key={`part-${i}`} dx={6}>
            {part}
          </tspan>,
        ],
  );
}

/** Centered multi-line text block. */
function Lines({
  x,
  y,
  lines,
  gap,
  ...props
}: { x: number; y: number; lines: string[]; gap: number } & ComponentProps<"text">) {
  return (
    <text x={x} y={y} textAnchor="middle" {...props}>
      {lines.map((line, i) => (
        <tspan key={line} x={x} dy={i === 0 ? 0 : gap}>
          {withSeparators(line)}
        </tspan>
      ))}
    </text>
  );
}

type BuyingCommitteeGraphicProps = ComponentProps<"svg"> & {
  /** Suffix keeps gradient ids unique when the graphic is rendered more than once. */
  titleId?: string;
};

export function BuyingCommitteeGraphic({ className, titleId, ...props }: BuyingCommitteeGraphicProps) {
  const uid = useId().replace(/:/g, "");
  const id = (name: string) => `${name}-${uid}`;
  const labelId = titleId ?? id("title");
  const descId = id("desc");

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${GRAPHIC_WIDTH} ${GRAPHIC_HEIGHT}`}
      role="img"
      aria-labelledby={`${labelId} ${descId}`}
      className={cn("block h-auto w-full", className)}
      fontFamily="Manrope, sans-serif"
      {...props}
    >
      <title id={labelId}>{data.title}</title>
      <desc id={descId}>
        Venn diagram of the buying committee: decision makers approve, fund and commit; influencers evaluate,
        shape and de-risk; champions advocate, mobilize and enable. Value and risk, sponsorship and validation sit
        in the overlaps, with closed-won at the centre. Side panels list buying triggers and signals and typical
        committee sizes, and a five-step journey runs Prioritize, Engage, Orchestrate, Accelerate, Convert.
      </desc>

      <defs>
        <radialGradient id={id("dm")} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor={role["decision-maker"].solid} stopOpacity={0.05} />
          <stop offset="70%" stopColor={role["decision-maker"].solid} stopOpacity={0.14} />
          <stop offset="100%" stopColor={role["decision-maker"].solid} stopOpacity={0.3} />
        </radialGradient>
        <radialGradient id={id("inf")} cx="45%" cy="50%" r="55%">
          <stop offset="0%" stopColor={role.influencer.solid} stopOpacity={0.05} />
          <stop offset="70%" stopColor={role.influencer.solid} stopOpacity={0.14} />
          <stop offset="100%" stopColor={role.influencer.solid} stopOpacity={0.3} />
        </radialGradient>
        <radialGradient id={id("ch")} cx="55%" cy="50%" r="55%">
          <stop offset="0%" stopColor={role.champion.solid} stopOpacity={0.05} />
          <stop offset="70%" stopColor={role.champion.solid} stopOpacity={0.14} />
          <stop offset="100%" stopColor={role.champion.solid} stopOpacity={0.3} />
        </radialGradient>
        <radialGradient id={id("won")} cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#9cd0ff" />
          <stop offset="100%" stopColor={role["decision-maker"].solid} />
        </radialGradient>
        <linearGradient id={id("teal")} x1="0" x2="1">
          <stop offset="0%" stopColor={primary} />
          <stop offset="100%" stopColor={primary} stopOpacity={0.15} />
        </linearGradient>
        <marker id={id("arrow")} viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 1 L10 5 L0 9 z" fill={muted} />
        </marker>
        <filter id={id("shadow")} x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000" floodOpacity="0.35" />
        </filter>
      </defs>

      {/* Canvas */}
      <rect width={GRAPHIC_WIDTH} height={GRAPHIC_HEIGHT} fill={canvas} />

      {/* ---------- Header ---------- */}
      <text x={24} y={58} fontSize={52} fontWeight={800} fill={ink} letterSpacing={-1}>
        {data.title}
      </text>
      <text x={28} y={88} fontSize={23} fontWeight={500} fill={body}>
        {data.subtitle}
      </text>
      <text x={28} y={114} fontSize={14.5} fontWeight={600} fill={body}>
        {data.scope}
      </text>
      <Lines x={28} y={138} lines={data.intro} gap={20} fontSize={15} fill={body} textAnchor="start" />

      <text x={1122} y={25} fontSize={11} fontWeight={600} fill={muted} letterSpacing={1.6}>
        {data.breadcrumb.map((item) => item.toUpperCase()).join("   /   ")}
      </text>
      <rect x={1122} y={42} width={52} height={3} rx={1.5} fill={`url(#${id("teal")})`} />
      <Lines x={1275} y={55} lines={data.promise} gap={22} fontSize={17} fill={body} textAnchor="start" />

      {/* ---------- Left: role lenses ---------- */}
      <rect x={24} y={184} width={403} height={632} rx={8} fill={panel} />
      <text x={40} y={220} fontSize={22} fontWeight={800} fill={ink}>
        Buying-Group Role Lenses
      </text>
      <text x={40} y={243} fontSize={15} fill={body}>
        Illustrative roles, not fixed assignments.
      </text>

      {data.lenses.map((lens, index) => {
        const top = [262, 434, 624][index];
        const height = [160, 180, 182][index];
        const color = role[lens.id];
        const Icon = [User, Users, Megaphone][index];
        let line = 0;
        return (
          <g key={lens.id} filter={`url(#${id("shadow")})`}>
            <rect x={36} y={top} width={380} height={height} rx={6} fill={card} stroke={hairline} strokeWidth={1} />
            <rect x={36} y={top} width={4} height={height} rx={2} fill={color.solid} />
            <IconBadge cx={79} cy={top + 42} fill={color.solid} Icon={Icon} />
            <text x={126} y={top + 36} fontSize={21} fontWeight={800} fill={color.text}>
              {lens.title}
            </text>
            <text x={127} y={top + 60} fontSize={15} fontWeight={700} fill={ink}>
              {withSeparators(lens.verbs)}
            </text>
            {lens.bullets.map((bullet) => {
              const parts = Array.isArray(bullet) ? bullet : [bullet];
              const y = top + 96 + line * 22.5;
              line += parts.length;
              return (
                <g key={parts[0]}>
                  <circle cx={74} cy={y - 5} r={2.6} fill={ink} />
                  <Lines x={95} y={y} lines={parts} gap={22.5} fontSize={14.5} fill={body} textAnchor="start" />
                </g>
              );
            })}
          </g>
        );
      })}

      {/* ---------- Centre: Venn diagram ---------- */}
      <g>
        <circle cx={799} cy={290} r={246} fill={`url(#${id("dm")})`} stroke={role["decision-maker"].solid} strokeOpacity={0.75} strokeWidth={1.5} />
        <circle cx={671} cy={520} r={223} fill={`url(#${id("inf")})`} stroke={role.influencer.solid} strokeOpacity={0.75} strokeWidth={1.5} />
        <circle cx={914} cy={521} r={217} fill={`url(#${id("ch")})`} stroke={role.champion.solid} strokeOpacity={0.75} strokeWidth={1.5} />
      </g>

      {/* Decision maker */}
      <IconBadge cx={800} cy={100} fill={role["decision-maker"].solid} Icon={User} />
      <text x={804} y={162} textAnchor="middle" fontSize={28} fontWeight={800} fill={ink}>
        Decision Maker
      </text>
      <text x={803} y={185} textAnchor="middle" fontSize={16.5} fontWeight={600} fill={role["decision-maker"].text}>
        {withSeparators("Approves | Funds | Commits")}
      </text>
      <text x={800} y={223} textAnchor="middle" fontSize={14.5} fill={body}>
        {withSeparators("CFO | Treasurer | VP Finance | Business Owner")}
      </text>
      <line x1={752} x2={850} y1={239} y2={239} stroke={primary} strokeOpacity={0.6} strokeWidth={1.2} />
      <Lines
        x={802}
        y={264}
        lines={["Investment criteria | Risk tolerance", "Strategic fit | Final approval"]}
        gap={22}
        fontSize={14.5}
        fill={body}
      />

      {/* Overlaps */}
      <text x={676} y={352} textAnchor="middle" fontSize={16.5} fontWeight={800} fill={ink}>
        VALUE + RISK
      </text>
      <Lines x={676} y={376} lines={["Evaluates", "the case"]} gap={20} fontSize={14.5} fill={body} />
      <text x={930} y={352} textAnchor="middle" fontSize={16.5} fontWeight={800} fill={ink}>
        SPONSORSHIP
      </text>
      <Lines x={930} y={376} lines={["Builds internal", "commitment"]} gap={20} fontSize={14.5} fill={body} />
      <text x={800} y={607} textAnchor="middle" fontSize={16.5} fontWeight={800} fill={ink}>
        VALIDATION
      </text>
      <Lines x={800} y={628} lines={["Builds internal", "confidence"]} gap={18} fontSize={13.5} fill={body} />

      {/* Closed-won core */}
      <circle cx={799} cy={477} r={93} fill={`url(#${id("won")})`} stroke={canvas} strokeWidth={4} />
      <Trophy x={776} y={402} width={46} height={46} color={onAccent} strokeWidth={1.8} />
      <text x={799} y={481} textAnchor="middle" fontSize={23} fontWeight={800} fill={onAccent}>
        CLOSED-WON
      </text>
      <Lines
        x={799}
        y={503}
        lines={["Aligned buying group.", "Lower risk.", "Greater value."]}
        gap={20}
        fontSize={14}
        fontWeight={600}
        fill={onAccent}
      />

      {/* Influencer */}
      <IconBadge cx={568} cy={447} fill={role.influencer.solid} Icon={Users} />
      <text x={574} y={505} textAnchor="middle" fontSize={27} fontWeight={800} fill={ink}>
        Influencer
      </text>
      <text x={574} y={529} textAnchor="middle" fontSize={15.5} fontWeight={700} fill={role.influencer.text}>
        {withSeparators("Evaluates | Shapes | De-risks")}
      </text>
      <Lines
        x={583}
        y={559}
        lines={["Finance Ops | IT/Security", "Procurement | Legal | End Users", "External Advisors"]}
        gap={20}
        fontSize={13.5}
        fill={body}
      />
      <Lines
        x={622}
        y={640}
        lines={["Technical fit | Integration", "Compliance | Usability", "Operational impact | Risk assessment"]}
        gap={20}
        fontSize={13.5}
        fill={body}
      />

      {/* Champion */}
      <IconBadge cx={1030} cy={447} fill={role.champion.solid} Icon={Megaphone} />
      <text x={1020} y={505} textAnchor="middle" fontSize={27} fontWeight={800} fill={ink}>
        Champion
      </text>
      <text x={1008} y={529} textAnchor="middle" fontSize={14} fontWeight={700} fill={role.champion.text}>
        {withSeparators("Advocates | Mobilizes | Enables")}
      </text>
      <Lines
        x={1008}
        y={559}
        lines={["Treasury Leader | Finance Leader", "Business Development Lead", "Operating Executive"]}
        gap={20}
        fontSize={13.5}
        fill={body}
      />
      <Lines
        x={982}
        y={642}
        lines={["Business need | Internal alignment", "Stakeholder engagement", "Proof of value | Adoption"]}
        gap={20}
        fontSize={13.5}
        fill={body}
      />

      {/* Arrows from the "roles are dynamic" note */}
      {[
        [543, 750, 722],
        [747, 750, 728],
        [795, 750, 704],
        [843, 750, 728],
        [1035, 750, 722],
      ].map(([x, y1, y2]) => (
        <line
          key={x}
          x1={x}
          x2={x}
          y1={y1}
          y2={y2}
          stroke={muted}
          strokeWidth={1.8}
          markerEnd={`url(#${id("arrow")})`}
        />
      ))}

      <rect x={465} y={759} width={650} height={72} rx={5} fill={panel} stroke={primary} strokeOpacity={0.45} strokeWidth={1.2} />
      <Users x={620} y={762} width={28} height={28} color={primary} strokeWidth={2.4} />
      <text x={657} y={783} fontSize={16} fontWeight={800} fill={ink}>
        ROLES ARE DYNAMIC, NOT FIXED.
      </text>
      <Lines
        x={790}
        y={803}
        lines={[
          "Champions can also be decision makers or influencers, and titles alone do not establish readiness.",
          "Readiness is shaped by decision authority, individual intent, engagement, and buying signals.",
        ]}
        gap={18}
        fontSize={12}
        fill={body}
      />

      {/* ---------- Right: triggers & signals ---------- */}
      <rect x={1117} y={98} width={398} height={378} rx={8} fill={panel} />
      <ChartNoAxesColumnIncreasing x={1130} y={108} width={44} height={44} color={primary} strokeWidth={3} />
      <text x={1201} y={137} fontSize={23} fontWeight={800} fill={ink}>
        Buying Triggers &amp; Signals
      </text>
      {data.triggers.map((trigger, index) => {
        const Icon = triggerIcons[index];
        const y = 168 + index * 34;
        return (
          <g key={trigger}>
            <Icon x={1143} y={y - 18} width={25} height={25} color={primary} strokeWidth={2.3} />
            <text x={1205} y={y} fontSize={14.5} fill={body}>
              {trigger}
            </text>
          </g>
        );
      })}
      <line x1={1141} x2={1500} y1={470} y2={470} stroke={hairline} />

      <rect x={1147} y={486} width={362} height={58} rx={6} fill={primary} fillOpacity={0.1} stroke={primary} strokeOpacity={0.35} />
      <ChartColumnIncreasing x={1159} y={492} width={42} height={42} color={primary} strokeWidth={2.4} />
      <text x={1218} y={511} fontSize={14.5} fontWeight={800} fill={ink}>
        Signals change stakeholder readiness.
      </text>
      <text x={1218} y={531} fontSize={11.5} fill={body}>
        Read, adapt, and revisit as the buying group evolves.
      </text>

      {/* ---------- Right: committee size ---------- */}
      <rect x={1147} y={561} width={368} height={256} rx={8} fill={panel} />
      <Building2 x={1158} y={568} width={42} height={42} color={primary} strokeWidth={2.4} />
      <text x={1217} y={596} fontSize={22} fontWeight={800} fill={ink}>
        Committee Size (Typical)
      </text>
      {data.committeeSizes.map((row, index) => {
        const y = [637, 680, 727][index];
        return (
          <g key={row.segment}>
            <Building2 x={1164} y={y - 22} width={30} height={30} color={primary} strokeWidth={2.2} />
            <text x={1229} y={y} fontSize={15} fontWeight={800} fill={ink}>
              {row.segment}
            </text>
            <text x={1352} y={y} fontSize={15} fill={body}>
              {row.size}
            </text>
            <line x1={1229} x2={1500} y1={y + 17} y2={y + 17} stroke={hairline} />
          </g>
        );
      })}
      <Users x={1158} y={756} width={48} height={48} color={primary} strokeWidth={2.4} />
      <text x={1229} y={775} fontSize={15} fontWeight={800} fill={ink}>
        Strategic accounts
      </text>
      <text x={1229} y={797} fontSize={15} fill={body}>
        Largest and most complex
      </text>

      {/* ---------- Bottom: buying group development ---------- */}
      <rect x={24} y={845} width={1491} height={115} rx={6} fill={panel} />
      <Lines
        x={40}
        y={877}
        lines={["Buying Group", "Development"]}
        gap={25}
        fontSize={23}
        fontWeight={800}
        fill={ink}
        textAnchor="start"
      />
      <Lines
        x={42}
        y={926}
        lines={["A signal-driven journey", "to closed-won."]}
        gap={20}
        fontSize={14.5}
        fill={body}
        textAnchor="start"
      />
      {data.journey.map((step, index) => {
        const start = journeyStarts[index];
        const end = journeyStarts[index + 1] ?? journeyEnd;
        const tip = 42;
        const color = journeyColors[index];
        const points = [
          [start, 845],
          [end, 845],
          [end + tip, 902.5],
          [end, 960],
          [start, 960],
          [start + tip, 902.5],
        ]
          .map((p) => p.join(","))
          .join(" ");
        return (
          <g key={step.title}>
            <polygon points={points} fill={color} />
            <circle cx={start + 75} cy={879} r={22} fill={ink} />
            <text x={start + 75} y={887} textAnchor="middle" fontSize={22} fontWeight={800} fill={color}>
              {index + 1}
            </text>
            <text x={start + 118} y={880} fontSize={18} fontWeight={800} fill={ink}>
              {step.title}
            </text>
            <Lines
              x={start + 118}
              y={905}
              lines={step.lines}
              gap={19}
              fontSize={14}
              fill={ink}
              fillOpacity={0.88}
              textAnchor="start"
            />
          </g>
        );
      })}

      {/* ---------- Footer ---------- */}
      <text x={28} y={996} fontSize={17} fontWeight={800} fill={ink}>
        Bank of the West (BMO)
        <tspan dx={18} fontWeight={400} fill={muted}>
          |
        </tspan>
        <tspan dx={18} fontSize={14.5} fontWeight={500} fill={primary}>
          TreasuryNow
        </tspan>
        <tspan dx={14} fontWeight={400} fill={muted}>
          |
        </tspan>
        <tspan dx={14} fontSize={14.5} fontWeight={500} fill={primary}>
          Enterprise Loans &amp; Business Development (“One Client &amp; One Desk”)
        </tspan>
      </text>
      <rect x={1222} y={989} width={52} height={3} rx={1.5} fill={`url(#${id("teal")})`} />
      <text x={1287} y={996} fontSize={16} fill={body}>
        Signals. Stakeholders. Pipeline.
      </text>
    </svg>
  );
}
