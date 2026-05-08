import { Copy, Plus, Sparkles } from "lucide-react";
import { options } from "../data/mockData";
import { Badge } from "../components/common/Badge";
import { Button } from "../components/common/Button";
import { Card } from "../components/common/Card";
import { money, percent } from "../utils/format";

export function SolutionOptionsPage() {
  return (
    <div className="page">
      <Card
        title="Solution Options"
        subtitle="Create, clone, modify, and compare multiple technical-commercial options before CPQ."
        actions={
          <>
            <Button variant="secondary"><Sparkles size={16} /> Recommend Options</Button>
            <Button variant="primary"><Plus size={16} /> Create Option</Button>
          </>
        }
      >
        <div className="option-card-grid">
          {options.map((option) => (
            <div key={option.id} className="solution-option-card">
              <div className="option-card-head">
                <div>
                  <h3>{option.name}</h3>
                  <p>{option.description}</p>
                </div>
                <div className="option-badges">
                  {option.recommended && <Badge tone="green">Recommended</Badge>}
                  <Badge tone={option.type === "Premium" ? "purple" : option.type === "Recommended" ? "blue" : "gray"}>
                    {option.type}
                  </Badge>
                </div>
              </div>

              <div className="option-stats">
                <div><span>Sites</span><strong>{option.sitesCovered}/{option.totalSites}</strong></div>
                <div><span>SLA</span><strong>{option.slaLevel}</strong></div>
                <div><span>Security</span><strong>{option.securityLevel}</strong></div>
                <div><span>Resilience</span><strong>{option.resilience}</strong></div>
                <div><span>NRC</span><strong>{money(option.nrc)}</strong></div>
                <div><span>MRC</span><strong>{money(option.mrc)}</strong></div>
                <div><span>Margin</span><strong>{percent(option.marginPercent)}</strong></div>
                <div><span>Timeline</span><strong>{option.deliveryTimeline}</strong></div>
              </div>

              <div className="option-card-footer">
                <Badge tone={option.risk === "Low" ? "green" : option.risk === "Medium" ? "amber" : "red"}>
                  {option.risk} Risk
                </Badge>
                <div>
                  <Button variant="ghost"><Copy size={14} /> Clone</Button>
                  <Button variant="secondary">Open Design</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
