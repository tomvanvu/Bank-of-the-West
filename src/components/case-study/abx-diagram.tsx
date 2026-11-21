import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  CornerUpLeft,
  Handshake,
  Megaphone,
  RefreshCw,
  Target,
  TrendingUp,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { abxDiagram, buyingRoles } from "@/data/bank-of-the-west";

const stageIcons: LucideIcon[] = [Target, Megaphone, Workflow, TrendingUp, Handshake];

export function AbxDiagram() {
  const [roleId, setRoleId] = useState(buyingRoles[0].id);
  const role = buyingRoles.find((r) => r.id === roleId) ?? buyingRoles[0];
  const lastCycleIndex = abxDiagram.cycle.length - 1;

  return (
    <section id="abx" aria-labelledby="bank-abx-title" className="abx-diagram">
      <p className="abx-kicker">{abxDiagram.kicker}</p>
      <h2 id="bank-abx-title" className="abx-title">
        {abxDiagram.title}
      </h2>

      <div className="abx-role-lens">
        <div className="abx-role-heading">
          <Users aria-hidden />
          <h3>{abxDiagram.roleHeading}</h3>
        </div>
        <p className="abx-role-premise">{abxDiagram.rolePremise}</p>
        <div className="abx-role-options" role="group" aria-label="Buying role">
          {buyingRoles.map((option) => (
            <Button
              key={option.id}
              variant="outline"
              aria-pressed={role.id === option.id}
              aria-controls="abx-role-context"
              className="abx-role-button"
              onClick={() => setRoleId(option.id)}
            >
              {option.label}
            </Button>
          ))}
        </div>
        <div id="abx-role-context" className="abx-role-context" aria-live="polite" aria-atomic="true">
          <p>{role.function}</p>
          <p>{role.titles}</p>
          <p>
            <strong>Readiness lens:</strong> {role.readiness}
          </p>
        </div>
        <p className="abx-role-note">{abxDiagram.roleNote}</p>
      </div>

      <div className="abx-learning-cycle">
        <div className="abx-cycle-heading">
          <RefreshCw aria-hidden />
          <h3>{abxDiagram.cycleHeading}</h3>
        </div>
        <ol aria-label="Buying group learning cycle">
          {abxDiagram.cycle.map((step, index) => (
            <li key={step}>
              <span>{step}</span>
              {index < lastCycleIndex ? <ArrowRight aria-hidden /> : <RefreshCw aria-hidden />}
            </li>
          ))}
        </ol>
        <p>{abxDiagram.cycleCopy}</p>
      </div>

      <ol className="abx-stages">
        {abxDiagram.stages.map((stage, index) => {
          const Icon = stageIcons[index] ?? Target;
          const phase = role.phases[index];
          const isOrchestrate = stage.title === "Orchestrate";

          return (
            <li key={stage.title} className="abx-stage">
              <div className="abx-stage-body">
                <h3>
                  <span>{String(index + 1).padStart(2, "0")}</span> {stage.title}
                </h3>
                <Icon aria-hidden className="abx-icon" />
                {isOrchestrate && (
                  <>
                    <p className="abx-emphasis">{stage.emphasis}</p>
                    <p className="abx-platform">{stage.detail}</p>
                  </>
                )}
                {stage.items.length > 0 && (
                  <ul>
                    {stage.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {!isOrchestrate && <p className="abx-emphasis">{stage.emphasis}</p>}
                {stage.providers && (
                  <ul className="abx-providers">
                    {stage.providers.map((provider, providerIndex) => (
                      <li key={provider.name}>
                        <span className="abx-provider-name">{provider.name}</span>
                        <span className="abx-provider-role">{provider.role}</span>
                        {providerIndex < stage.providers!.length - 1 && (
                          <ArrowDown aria-hidden className="abx-provider-arrow" />
                        )}
                      </li>
                    ))}
                  </ul>
                )}
                {!isOrchestrate && stage.detail && <p className="abx-platform">{stage.detail}</p>}
                {stage.caption && <p className="abx-caption">{stage.caption}</p>}
                {phase && (
                  <div className="abx-role-phase" data-role={role.id}>
                    <p className="abx-phase-kicker">{role.label} lens</p>
                    <h4>{phase.focus}</h4>
                    <p>{phase.action}</p>
                    <p className="abx-role-signal">
                      <strong>Signals to revisit</strong>
                      {phase.signal}
                    </p>
                  </div>
                )}
              </div>
              {stage.signal && (
                <div className="abx-connector">
                  <ArrowRight aria-hidden className="abx-arrow-right" />
                  <ArrowDown aria-hidden className="abx-arrow-down" />
                  <span>{stage.signal}</span>
                </div>
              )}
            </li>
          );
        })}
      </ol>

      <div className="abx-feedback">
        <CornerUpLeft aria-hidden />
        <div>
          <p>{abxDiagram.feedback}</p>
          <p>{abxDiagram.feedbackDetail}</p>
        </div>
      </div>

      <div className="abx-impact">
        <h3>Business impact</h3>
        <dl>
          {abxDiagram.results.map((result, index) => (
            <div key={result.label}>
              <dt>
                {index === 3 ? (
                  <>
                    <span className="abx-cycle-before">9 → </span>6.8 <span className="abx-unit">months</span>
                  </>
                ) : (
                  result.value
                )}
              </dt>
              <dd>{result.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
