import { Lock, Shuffle, Wand2 } from "lucide-react";
import { customerSelection, options, siteGroups } from "../data/mockData";
import { Badge } from "../components/common/Badge";
import { Button } from "../components/common/Button";
import { Card } from "../components/common/Card";

export function CustomerSelectionPage() {
  return (
    <div className="page">
      <Card
        title="Customer Selection"
        subtitle="Record customer decision and generate selected solution."
        actions={
          <>
            <Button variant="secondary"><Wand2 size={16} /> Create Revised Option</Button>
            <Button variant="primary"><Lock size={16} /> Lock Selected Solution</Button>
          </>
        }
      >
        <div className="selection-summary">
          <div>
            <span>Selection Mode</span>
            <strong>{customerSelection.mode}</strong>
          </div>
          <div>
            <span>Status</span>
            <Badge tone="amber">{customerSelection.status}</Badge>
          </div>
          <p>{customerSelection.summary}</p>
        </div>

        <div className="selection-matrix">
          <div className="selection-matrix-head">
            <Shuffle size={18} />
            <strong>Mixed Option Selection by Site Group</strong>
          </div>

          {customerSelection.selectedGroups.map((line) => {
            const group = siteGroups.find((item) => item.id === line.siteGroupId);
            const option = options.find((item) => item.id === line.optionId);
            return (
              <div key={line.siteGroupId} className="selection-row">
                <div>
                  <strong>{group?.name}</strong>
                  <span>{group?.description}</span>
                </div>
                <div>
                  <Badge tone={option?.type === "Premium" ? "purple" : option?.type === "Recommended" ? "blue" : "gray"}>
                    {option?.name}
                  </Badge>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      <Card title="Selected Solution Preview" subtitle="This will become the source of CPQ transfer.">
        <div className="quote-tree">
          <div className="quote-tree-root">Selected Solution: ABC Bank Hybrid SD-WAN Final Design</div>
          <div className="quote-tree-node">Critical Sites → Option C - Premium SASE</div>
          <div className="quote-tree-node">Standard Branches → Option B - Recommended</div>
          <div className="quote-tree-node">Small Branches → Option A - Cost Optimized</div>
          <div className="quote-tree-node">Shared Components → Service Desk, Reporting Portal, Project Management</div>
        </div>
      </Card>
    </div>
  );
}
