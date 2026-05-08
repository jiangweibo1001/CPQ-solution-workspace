import { AlertTriangle, CheckCircle2, Send, XCircle } from "lucide-react";
import { bomItems, cpqTransferValidations, customerSelection, options, siteGroups } from "../data/mockData";
import { Badge } from "../components/common/Badge";
import { Button } from "../components/common/Button";
import { Card } from "../components/common/Card";
import { money } from "../utils/format";

export function CPQTransferPage() {
  const failed = cpqTransferValidations.filter((item) => item.status === "Failed").length;
  const warnings = cpqTransferValidations.filter((item) => item.status === "Warning").length;

  return (
    <div className="page">
      <Card
        title="CPQ Transfer"
        subtitle="Validate and transfer the selected solution into formal CPQ quote structure."
        actions={
          <>
            <Button variant="secondary">Run Validation</Button>
            <Button variant="primary" disabled={failed > 0}><Send size={16} /> Transfer to CPQ</Button>
          </>
        }
      >
        <div className="transfer-status">
          <div>
            <strong>{failed === 0 ? "Ready with warnings" : "Not ready for CPQ transfer"}</strong>
            <span>{failed} failed validations, {warnings} warnings</span>
          </div>
          <Badge tone={failed === 0 ? "amber" : "red"}>{failed === 0 ? "Validate Again" : "Action Required"}</Badge>
        </div>

        <div className="validation-grid">
          {cpqTransferValidations.map((item) => {
            const Icon = item.status === "Passed" ? CheckCircle2 : item.status === "Warning" ? AlertTriangle : XCircle;
            return (
              <div key={item.id} className={`validation-card ${item.status.toLowerCase()}`}>
                <div className="validation-head">
                  <Icon size={18} />
                  <strong>{item.label}</strong>
                </div>
                <Badge tone={item.status === "Passed" ? "green" : item.status === "Warning" ? "amber" : "red"}>
                  {item.status}
                </Badge>
                <p>{item.detail}</p>
              </div>
            );
          })}
        </div>
      </Card>

      <div className="page-grid">
        <Card title="CPQ Quote Structure Preview" subtitle="Selected solution mapping into CPQ quote groups">
          <div className="quote-tree">
            <div className="quote-tree-root">CPQ Quote: ABC Bank SD-WAN Proposal</div>
            {customerSelection.selectedGroups.map((line) => {
              const group = siteGroups.find((item) => item.id === line.siteGroupId);
              const option = options.find((item) => item.id === line.optionId);
              return (
                <div key={line.siteGroupId} className="quote-tree-node">
                  Quote Group: {group?.name} - {option?.type}
                </div>
              );
            })}
            <div className="quote-tree-node">Shared Managed Service Components</div>
          </div>
        </Card>

        <Card title="Transfer Payload Summary" subtitle="Commercial data to be sent to CPQ">
          <div className="payload-summary">
            <div><span>Transfer Pattern</span><strong>Selected Solution Only</strong></div>
            <div><span>Selection Mode</span><strong>{customerSelection.mode}</strong></div>
            <div><span>Quote Groups</span><strong>{customerSelection.selectedGroups.length + 1}</strong></div>
            <div><span>Sample Quote Lines</span><strong>{bomItems.length}</strong></div>
            <div><span>Total Sample NRC Price</span><strong>{money(bomItems.reduce((sum, item) => sum + item.nrcPrice, 0))}</strong></div>
            <div><span>Total Sample MRC Price</span><strong>{money(bomItems.reduce((sum, item) => sum + item.mrcPrice, 0))}</strong></div>
          </div>
        </Card>
      </div>
    </div>
  );
}
