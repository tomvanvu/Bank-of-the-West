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

/** Design canvas — every coordinate below is on this 1536 × 2528 grid. */
export const GRAPHIC_WIDTH = 1536;
export const GRAPHIC_HEIGHT = 2528;

/* Layout grid */
const M = 56; // outer margin
const R = GRAPHIC_WIDTH - M; // right edge of content
const RC = 1052; // left edge of the right-hand panels
const V = { x: 540, y: 612 }; // Venn origin (centre of the decision-maker circle)
const J = { top: 2262, height: 166, start: 286, step: 228, tip: 44 }; // journey band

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

/** Buying stages by segment: rows share one month scale so cycle lengths compare directly. */
const S = { top: 1750, rowTop: 1904, rowHeight: 92, rowGap: 12, trackLeft: 330, trackRight: RC - 40, months: 18 };
const monthX = (m: number) => S.trackLeft + (m / S.months) * (S.trackRight - S.trackLeft);
const stageColors = { engagement: "#46bba5", consideration: "#63aaec", abx: "#a58de6" } as const;

const journeyColors = ["#1a3f66", "#145080", "#005451", "#4d397c", "#3b296b"];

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
        committee sizes. A buying-stage band compares how long SMB (weeks to 3 months), mid-market (3 to 6
        months) and enterprise (6 to 18+ months) buyers spend in engagement, consideration and the ABM/ABX sales
        cycle, and what each values. A five-step journey runs Prioritize, Engage, Orchestrate, Accelerate, Convert.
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
      <text x={M} y={100} fontSize={64} fontWeight={800} fill={ink} letterSpacing={-1.5}>
        {data.title}
      </text>
      <text x={M + 2} y={150} fontSize={27} fontWeight={500} fill={body}>
        {data.subtitle}
      </text>
      <text x={M + 2} y={192} fontSize={16.5} fontWeight={650} fill={body}>
        {data.scope}
      </text>
      <text x={M + 2} y={220} fontSize={16.5} fill={muted}>
        {data.intro.join(" ")}
      </text>

      <text x={R} y={78} textAnchor="end" fontSize={12} fontWeight={650} fill={muted} letterSpacing={2}>
        {data.breadcrumb.map((item) => item.toUpperCase()).join("   /   ")}
      </text>
      <rect x={R - 56} y={98} width={56} height={3} rx={1.5} fill={`url(#${id("teal")})`} />
      <Lines x={R} y={136} lines={data.promise} gap={27} fontSize={19} fill={body} textAnchor="end" />

      <line x1={M} x2={R} y1={256} y2={256} stroke={hairline} />

      {/* ---------- Venn diagram ---------- */}
      <g transform={`translate(${V.x} ${V.y})`}>
        <circle cx={0} cy={0} r={295} fill={`url(#${id("dm")})`} stroke={role["decision-maker"].solid} strokeOpacity={0.75} strokeWidth={1.5} />
        <circle cx={-140} cy={265} r={255} fill={`url(#${id("inf")})`} stroke={role.influencer.solid} strokeOpacity={0.75} strokeWidth={1.5} />
        <circle cx={140} cy={265} r={255} fill={`url(#${id("ch")})`} stroke={role.champion.solid} strokeOpacity={0.75} strokeWidth={1.5} />

        {/* Decision maker */}
        <IconBadge cx={0} cy={-228} r={34} fill={role["decision-maker"].solid} Icon={User} />
        <text x={0} y={-160} textAnchor="middle" fontSize={32} fontWeight={800} fill={ink}>
          Decision Maker
        </text>
        <text x={0} y={-129} textAnchor="middle" fontSize={18} fontWeight={650} fill={role["decision-maker"].text}>
          {withSeparators("Approves | Funds | Commits")}
        </text>
        <text x={0} y={-86} textAnchor="middle" fontSize={16} fill={body}>
          {withSeparators("CFO | Treasurer | VP Finance | Business Owner")}
        </text>
        <line x1={-52} x2={52} y1={-66} y2={-66} stroke={primary} strokeOpacity={0.6} strokeWidth={1.2} />
        <Lines
          x={0}
          y={-38}
          lines={["Investment criteria | Risk tolerance", "Strategic fit | Final approval"]}
          gap={26}
          fontSize={16}
          fill={body}
        />

        {/* Overlaps */}
        <text x={-150} y={72} textAnchor="middle" fontSize={18} fontWeight={800} fill={ink} letterSpacing={0.5}>
          VALUE + RISK
        </text>
        <Lines x={-150} y={100} lines={["Evaluates", "the case"]} gap={23} fontSize={15.5} fill={body} />
        <text x={150} y={72} textAnchor="middle" fontSize={18} fontWeight={800} fill={ink} letterSpacing={0.5}>
          SPONSORSHIP
        </text>
        <Lines x={150} y={100} lines={["Builds internal", "commitment"]} gap={23} fontSize={15.5} fill={body} />
        <text x={0} y={352} textAnchor="middle" fontSize={17} fontWeight={800} fill={ink} letterSpacing={0.5}>
          VALIDATION
        </text>
        <Lines x={0} y={376} lines={["Builds internal", "confidence"]} gap={21} fontSize={14.5} fill={body} />

        {/* Closed-won core */}
        <circle cx={0} cy={215} r={108} fill={`url(#${id("won")})`} stroke={canvas} strokeWidth={5} />
        <Trophy x={-25} y={128} width={50} height={50} color={onAccent} strokeWidth={1.8} />
        <text x={0} y={222} textAnchor="middle" fontSize={25} fontWeight={800} fill={onAccent}>
          CLOSED-WON
        </text>
        <Lines
          x={0}
          y={249}
          lines={["Aligned buying group.", "Lower risk.", "Greater value."]}
          gap={21}
          fontSize={15}
          fontWeight={600}
          fill={onAccent}
        />

        {/* Influencer */}
        <IconBadge cx={-266} cy={178} r={34} fill={role.influencer.solid} Icon={Users} />
        <text x={-262} y={250} textAnchor="middle" fontSize={31} fontWeight={800} fill={ink}>
          Influencer
        </text>
        <text x={-262} y={279} textAnchor="middle" fontSize={16.5} fontWeight={700} fill={role.influencer.text}>
          {withSeparators("Evaluates | Shapes | De-risks")}
        </text>
        <Lines
          x={-250}
          y={318}
          lines={["Finance Ops | IT/Security", "Procurement | Legal | End Users", "External Advisors"]}
          gap={24}
          fontSize={15}
          fill={body}
        />
        <Lines
          x={-175}
          y={404}
          lines={["Technical fit | Integration", "Compliance | Usability", "Operational impact | Risk assessment"]}
          gap={23}
          fontSize={14.5}
          fill={body}
        />

        {/* Champion */}
        <IconBadge cx={266} cy={178} r={34} fill={role.champion.solid} Icon={Megaphone} />
        <text x={262} y={250} textAnchor="middle" fontSize={31} fontWeight={800} fill={ink}>
          Champion
        </text>
        <text x={262} y={279} textAnchor="middle" fontSize={16} fontWeight={700} fill={role.champion.text}>
          {withSeparators("Advocates | Mobilizes | Enables")}
        </text>
        <Lines
          x={250}
          y={318}
          lines={["Treasury Leader | Finance Leader", "Business Development Lead", "Operating Executive"]}
          gap={24}
          fontSize={15}
          fill={body}
        />
        <Lines
          x={196}
          y={422}
          lines={["Business need | Internal alignment", "Stakeholder engagement", "Proof of value | Adoption"]}
          gap={23}
          fontSize={14.5}
          fill={body}
        />

        {/* Arrows from the "roles are dynamic" note up into each role */}
        {[
          [-282, 470],
          [-60, 500],
          [0, 476],
          [60, 500],
          [282, 470],
        ].map(([x, tipY]) => (
          <line
            key={x}
            x1={x}
            x2={x}
            y1={584}
            y2={tipY + 22}
            stroke={muted}
            strokeWidth={1.8}
            markerEnd={`url(#${id("arrow")})`}
          />
        ))}

        <rect x={-430} y={596} width={860} height={100} rx={8} fill={panel} stroke={primary} strokeOpacity={0.45} strokeWidth={1.2} />
        <Users x={-172} y={614} width={30} height={30} color={primary} strokeWidth={2.4} />
        <text x={-130} y={638} fontSize={18} fontWeight={800} fill={ink} letterSpacing={0.5}>
          ROLES ARE DYNAMIC, NOT FIXED.
        </text>
        <Lines
          x={0}
          y={664}
          lines={[
            "Champions can also be decision makers or influencers, and titles alone do not establish readiness.",
            "Readiness is shaped by decision authority, individual intent, engagement, and buying signals.",
          ]}
          gap={21}
          fontSize={14}
          fill={body}
        />
      </g>

      {/* ---------- Right: triggers & signals ---------- */}
      <rect x={RC} y={292} width={R - RC} height={480} rx={10} fill={panel} />
      <ChartNoAxesColumnIncreasing x={RC + 24} y={316} width={44} height={44} color={primary} strokeWidth={3} />
      <text x={RC + 84} y={348} fontSize={25} fontWeight={800} fill={ink}>
        Buying Triggers &amp; Signals
      </text>
      <line x1={RC + 24} x2={R - 24} y1={378} y2={378} stroke={hairline} />
      {data.triggers.map((trigger, index) => {
        const Icon = triggerIcons[index];
        const y = 414 + index * 41;
        return (
          <g key={trigger}>
            <Icon x={RC + 30} y={y - 19} width={25} height={25} color={primary} strokeWidth={2.2} />
            <text x={RC + 76} y={y} fontSize={15.5} fill={body}>
              {trigger}
            </text>
          </g>
        );
      })}

      <rect x={RC} y={796} width={R - RC} height={88} rx={10} fill={primary} fillOpacity={0.1} stroke={primary} strokeOpacity={0.35} />
      <ChartColumnIncreasing x={RC + 24} y={818} width={44} height={44} color={primary} strokeWidth={2.4} />
      <text x={RC + 84} y={835} fontSize={16.5} fontWeight={800} fill={ink}>
        Signals change stakeholder readiness.
      </text>
      <text x={RC + 84} y={861} fontSize={14} fill={body}>
        Read, adapt, and revisit as the buying group evolves.
      </text>

      {/* ---------- Right: committee size ---------- */}
      <rect x={RC} y={908} width={R - RC} height={401} rx={10} fill={panel} />
      <Building2 x={RC + 24} y={932} width={44} height={44} color={primary} strokeWidth={2.4} />
      <text x={RC + 84} y={964} fontSize={25} fontWeight={800} fill={ink}>
        Committee Size (Typical)
      </text>
      <line x1={RC + 24} x2={R - 24} y1={994} y2={994} stroke={hairline} />
      {data.committeeSizes.map((row, index) => {
        const y = 1040 + index * 58;
        return (
          <g key={row.segment}>
            <Building2 x={RC + 30} y={y - 22} width={30} height={30} color={primary} strokeWidth={2.2} />
            <text x={RC + 84} y={y} fontSize={16.5} fontWeight={800} fill={ink}>
              {row.segment}
            </text>
            <text x={RC + 214} y={y} fontSize={16.5} fill={body}>
              {row.size}
            </text>
            <line x1={RC + 84} x2={R - 24} y1={y + 22} y2={y + 22} stroke={hairline} />
          </g>
        );
      })}
      <Users x={RC + 24} y={1206} width={46} height={46} color={primary} strokeWidth={2.4} />
      <text x={RC + 84} y={1226} fontSize={16.5} fontWeight={800} fill={ink}>
        Strategic accounts
      </text>
      <text x={RC + 84} y={1252} fontSize={16} fill={body}>
        Largest and most complex
      </text>

      <line x1={M} x2={R} y1={1350} y2={1350} stroke={hairline} />

      {/* ---------- Role lenses ---------- */}
      <text x={M} y={1404} fontSize={28} fontWeight={800} fill={ink}>
        Buying-Group Role Lenses
      </text>
      <text x={M} y={1436} fontSize={16.5} fill={muted}>
        Illustrative roles, not fixed assignments.
      </text>
      {data.lenses.map((lens, index) => {
        const cardWidth = (R - M - 2 * 32) / 3;
        const x = M + index * (cardWidth + 32);
        const top = 1466;
        const height = 240;
        const color = role[lens.id];
        const Icon = [User, Users, Megaphone][index];
        let row = 0;
        return (
          <g key={lens.id} filter={`url(#${id("shadow")})`}>
            <rect x={x} y={top} width={cardWidth} height={height} rx={10} fill={card} stroke={hairline} />
            <rect x={x} y={top + 18} width={4} height={height - 36} rx={2} fill={color.solid} />
            <IconBadge cx={x + 58} cy={top + 56} r={32} fill={color.solid} Icon={Icon} />
            <text x={x + 108} y={top + 50} fontSize={23} fontWeight={800} fill={color.text}>
              {lens.title}
            </text>
            <text x={x + 108} y={top + 78} fontSize={16} fontWeight={700} fill={ink}>
              {withSeparators(lens.verbs)}
            </text>
            {lens.bullets.map((bullet) => {
              const parts = Array.isArray(bullet) ? bullet : [bullet];
              const y = top + 130 + row * 26;
              row += parts.length;
              return (
                <g key={parts[0]}>
                  <circle cx={x + 34} cy={y - 5} r={2.8} fill={color.solid} />
                  <Lines x={x + 50} y={y} lines={parts} gap={26} fontSize={15.5} fill={body} textAnchor="start" />
                </g>
              );
            })}
          </g>
        );
      })}

      {/* ---------- Buying stages by segment ---------- */}
      <line x1={M} x2={R} y1={S.top} y2={S.top} stroke={hairline} />
      <text x={M} y={S.top + 54} fontSize={28} fontWeight={800} fill={ink}>
        Buying Stages by Segment
      </text>
      <text x={M} y={S.top + 86} fontSize={16.5} fill={muted}>
        Same stages, different clocks. Bars share one time scale, ending at closed-won (●); ranges are typical, not fixed.
      </text>
      {data.stages.map((stage, index) => {
        const x = [R - 508, R - 362, R - 196][index];
        return (
          <g key={stage.id}>
            <rect x={x} y={S.top + 40} width={16} height={16} rx={4} fill={stageColors[stage.id]} />
            <text x={x + 26} y={S.top + 54} fontSize={15} fontWeight={700} fill={body}>
              {stage.label}
            </text>
          </g>
        );
      })}
      <text x={M + 24} y={S.rowTop - 22} fontSize={13} fontWeight={800} letterSpacing={1.2} fill={muted}>
        SEGMENT · TYPICAL CYCLE
      </text>
      <text x={RC} y={S.rowTop - 22} fontSize={13} fontWeight={800} letterSpacing={1.2} fill={muted}>
        WHAT THEY VALUE
      </text>
      {Array.from({ length: S.months / 3 + 1 }, (_, i) => i * 3).map((m) => (
        <g key={m}>
          <line
            x1={monthX(m)}
            x2={monthX(m)}
            y1={S.rowTop - 12}
            y2={S.rowTop + 3 * S.rowHeight + 2 * S.rowGap}
            stroke={hairline}
            strokeDasharray={m === 0 ? undefined : "3 5"}
          />
          <text x={monthX(m)} y={S.rowTop - 22} textAnchor="middle" fontSize={13} fontWeight={700} fill={muted}>
            {m === 0 ? "0" : m === S.months ? `${m}+ mo` : `${m} mo`}
          </text>
        </g>
      ))}
      {data.segmentCycles.map((row, index) => {
        const top = S.rowTop + index * (S.rowHeight + S.rowGap);
        const barY = top + S.rowHeight / 2 - 15;
        let elapsed = 0;
        const end = row.months.reduce((a, b) => a + b, 0);
        return (
          <g key={row.segment}>
            <rect x={M} y={top} width={R - M} height={S.rowHeight} rx={10} fill={panel} fillOpacity={0.85} />
            <text x={M + 24} y={top + 34} fontSize={21} fontWeight={800} fill={ink}>
              {row.segment}
            </text>
            <text x={M + 24} y={top + 58} fontSize={15} fontWeight={700} fill={primary}>
              {row.cycle}
            </text>
            <text x={M + 24} y={top + 79} fontSize={13.5} fill={muted}>
              {row.committee}
            </text>
            {row.tail ? (
              <line
                x1={monthX(end)}
                x2={monthX(end + row.tail)}
                y1={barY + 15}
                y2={barY + 15}
                stroke={stageColors.abx}
                strokeWidth={3}
                strokeDasharray="6 6"
                strokeOpacity={0.7}
              />
            ) : null}
            {data.stages.map((stage, i) => {
              const x = monthX(elapsed);
              const width = monthX(elapsed + row.months[i]) - x;
              elapsed += row.months[i];
              const fits = width >= stage.label.length * 7.4 + 16;
              return (
                <g key={stage.id}>
                  <rect
                    x={x}
                    y={barY}
                    width={width - (i < 2 ? 2 : 0)}
                    height={30}
                    rx={i === 0 || i === 2 ? 6 : 0}
                    fill={stageColors[stage.id]}
                  />
                  {fits ? (
                    <text
                      x={x + width / 2}
                      y={barY + 20}
                      textAnchor="middle"
                      fontSize={13}
                      fontWeight={800}
                      fill={onAccent}
                    >
                      {stage.label}
                    </text>
                  ) : null}
                </g>
              );
            })}
            <circle cx={monthX(end)} cy={barY + 15} r={9} fill={ink} stroke={canvas} strokeWidth={3} />
            <line x1={RC - 20} x2={RC - 20} y1={top + 16} y2={top + S.rowHeight - 16} stroke={hairline} />
            <text x={RC} y={top + 33} fontSize={16} fontWeight={800} fill={ink}>
              {row.headline}
            </text>
            <Lines x={RC} y={top + 57} lines={row.lines} gap={21} fontSize={15} fill={body} textAnchor="start" />
          </g>
        );
      })}

      {/* ---------- Buying group development ---------- */}
      <rect x={M} y={J.top} width={R - M} height={J.height} rx={10} fill={panel} />
      <Lines
        x={M + 22}
        y={J.top + 52}
        lines={["Buying Group", "Development"]}
        gap={29}
        fontSize={25}
        fontWeight={800}
        fill={ink}
        textAnchor="start"
      />
      <Lines
        x={M + 22}
        y={J.top + 116}
        lines={["A signal-driven journey", "to closed-won."]}
        gap={22}
        fontSize={15}
        fill={muted}
        textAnchor="start"
      />
      {data.journey.map((step, index) => {
        const start = J.start + index * J.step;
        const end = start + J.step;
        const mid = J.top + J.height / 2;
        const bottom = J.top + J.height;
        const color = journeyColors[index];
        const points = [
          [start, J.top],
          [end, J.top],
          [end + J.tip, mid],
          [end, bottom],
          [start, bottom],
          [start + J.tip, mid],
        ]
          .map((p) => p.join(","))
          .join(" ");
        return (
          <g key={step.title}>
            <polygon points={points} fill={color} />
            <circle cx={start + 74} cy={J.top + 46} r={22} fill={ink} />
            <text x={start + 74} y={J.top + 54} textAnchor="middle" fontSize={21} fontWeight={800} fill={color}>
              {index + 1}
            </text>
            <text x={start + 108} y={J.top + 53} fontSize={20} fontWeight={800} fill={ink}>
              {step.title}
            </text>
            <Lines
              x={start + 74}
              y={J.top + 98}
              lines={step.lines}
              gap={22}
              fontSize={15}
              fill={ink}
              fillOpacity={0.88}
              textAnchor="start"
            />
          </g>
        );
      })}

      {/* ---------- Footer ---------- */}
      <line x1={M} x2={R} y1={2458} y2={2458} stroke={hairline} />
      <text x={M} y={2492} fontSize={18} fontWeight={800} fill={ink}>
        Bank of the West (BMO)
        <tspan dx={18} fontWeight={400} fill={separator}>
          |
        </tspan>
        <tspan dx={18} fontSize={15.5} fontWeight={500} fill={primary}>
          TreasuryNow
        </tspan>
        <tspan dx={14} fontWeight={400} fill={separator}>
          |
        </tspan>
        <tspan dx={14} fontSize={15.5} fontWeight={500} fill={primary}>
          Enterprise Loans &amp; Business Development (“One Client &amp; One Desk”)
        </tspan>
      </text>
      <rect x={R - 360} y={2485} width={52} height={3} rx={1.5} fill={`url(#${id("teal")})`} />
      <text x={R} y={2492} textAnchor="end" fontSize={17} fill={body}>
        Signals. Stakeholders. Pipeline.
      </text>
    </svg>
  );
}
