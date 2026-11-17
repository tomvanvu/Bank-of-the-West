import type { Outcome } from "@/data/bank-of-the-west";

export function CaseMetrics({ outcomes }: { outcomes: Outcome[] }) {
  return (
    <div className="metrics">
      {outcomes.map(([value, label]) => (
        <div key={label} className="metric">
          <p className="metric-value text-primary">{value}</p>
          <p className="metric-label">{label}</p>
        </div>
      ))}
    </div>
  );
}
