import { AlertTriangle, ArrowRight, CheckCircle2 } from "lucide-react";
import { bomItems, cpqTransferValidations, feasibilityResults, options, requirements, sites, solutionCase, vendorRFQs } from "../data/mockData";
import { money } from "../utils/format";
import { Badge } from "../components/common/Badge";
import { Button } from "../components/common/Button";
import { Card } from "../components/common/Card";
import { MetricCard } from "../components/workspace/MetricCard";
import { ProgressTracker } from "../components/workspace/ProgressTracker";

export function OverviewPage() {
  const pendingRFQs = vendorRFQs.filter((rfq) => rfq.status === "Sent").length;
  const feasibilityIssues = feasibilityResults.filter((item) => item.status !== "Feasible").length;
  const missingMapping = bomItems.filter((item) => !item.cpqProductOfferingId).length;

  return (
    <div className="page">
      <div className="page-grid">
        <Card title="Workspace Progress" subtitle="Requirement-first journey status">
          <ProgressTracker currentStep={3} />
        </Card>

        <Card title="Case Team" subtitle="Primary ownership">
          <div className="team-list">
            <div>
              <span>Sales Owner</span>
              <strong>{solutionCase.salesOwner}</strong>
            </div>
            <div>
              <span>Solution Architect</span>
              <strong>{solutionCase.solutionArchitect}</strong>
            </div>
            <div>
              <span>Target Submission</span>
              <strong>{solutionCase.targetSubmissionDate}</strong>
            </div>
          </div>
        </Card>
      </div>

      <div className="metrics-grid">
        <MetricCard label="Sites" value={80} hint={`${sites.length} sample sites loaded`} />
        <MetricCard label="Options" value={options.length} hint="Good / Better / Best" />
        <MetricCard label="Requirements" value={requirements.length} hint="Captured items" />
        <MetricCard label="Pending RFQs" value={pendingRFQs} hint="Need vendor response" />
        <MetricCard label="Feasibility Issues" value={feasibilityIssues} hint="Pending / partial" />
        <MetricCard label="Missing CPQ Mapping" value={missingMapping} hint="Blocks transfer" />
      </div>

      <div className="page-grid">
        <Card title="Solution Options" subtitle="Commercial summary before CPQ">
          <div className="option-mini-list">
            {options.map((option) => (
              <div key={option.id} className="option-mini">
                <div>
                  <strong>{option.name}</strong>
                  <p>{option.description}</p>
                </div>
                <div className="option-mini-values">
                  {option.recommended && <Badge tone="green">Recommended</Badge>}
                  <span>{money(option.nrc)} NRC</span>
                  <span>{money(option.mrc)} MRC</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Recommended Next Actions" subtitle="Operational actions to move toward CPQ">
          <div className="action-list">
            <div className="action-item warning">
              <AlertTriangle size={18} />
              <div>
                <strong>Complete vendor quote for Japan installation</strong>
                <span>RFQ-2026-002 is still waiting for response.</span>
              </div>
              <Button variant="ghost">
                Open <ArrowRight size={14} />
              </Button>
            </div>
            <div className="action-item warning">
              <AlertTriangle size={18} />
              <div>
                <strong>Resolve missing CPQ mapping</strong>
                <span>Standard onsite installation has no CPQ product offering.</span>
              </div>
              <Button variant="ghost">
                Map <ArrowRight size={14} />
              </Button>
            </div>
            <div className="action-item success">
              <CheckCircle2 size={18} />
              <div>
                <strong>Option comparison is ready</strong>
                <span>All three customer-visible options can be presented.</span>
              </div>
              <Button variant="ghost">
                View <ArrowRight size={14} />
              </Button>
            </div>
          </div>
        </Card>
      </div>

      <Card title="CPQ Transfer Readiness" subtitle="Latest validation snapshot">
        <div className="validation-grid">
          {cpqTransferValidations.map((item) => (
            <div key={item.id} className={`validation-card ${item.status.toLowerCase()}`}>
              <strong>{item.label}</strong>
              <Badge tone={item.status === "Passed" ? "green" : item.status === "Warning" ? "amber" : "red"}>
                {item.status}
              </Badge>
              <p>{item.detail}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
