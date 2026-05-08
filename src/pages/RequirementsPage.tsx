import { Plus, Sparkles, Upload } from "lucide-react";
import { requirements } from "../data/mockData";
import { RequirementItem } from "../types/workspace";
import { Badge } from "../components/common/Badge";
import { Button } from "../components/common/Button";
import { Card } from "../components/common/Card";
import { Column, DataTable } from "../components/common/DataTable";

export function RequirementsPage() {
  const columns: Column<RequirementItem>[] = [
    { key: "category", header: "Category", render: (row) => <Badge tone="blue">{row.category}</Badge> },
    { key: "title", header: "Requirement", render: (row) => <strong>{row.title}</strong> },
    { key: "description", header: "Description", render: (row) => row.description },
    {
      key: "priority",
      header: "Priority",
      render: (row) => (
        <Badge tone={row.priority === "Critical" ? "red" : row.priority === "High" ? "amber" : "gray"}>
          {row.priority}
        </Badge>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (row) => (
        <Badge tone={row.status === "Confirmed" ? "green" : row.status === "Gap" ? "red" : "amber"}>
          {row.status}
        </Badge>
      ),
    },
  ];

  return (
    <div className="page">
      <Card
        title="Requirement Capture"
        subtitle="Capture business, technical, commercial, SLA, security, delivery, and compliance requirements."
        actions={
          <>
            <Button variant="secondary"><Upload size={16} /> Import RFP</Button>
            <Button variant="secondary"><Sparkles size={16} /> AI Extract</Button>
            <Button variant="primary"><Plus size={16} /> Add Requirement</Button>
          </>
        }
      >
        <DataTable rows={requirements} columns={columns} />
      </Card>

      <div className="page-grid">
        <Card title="Requirement Coverage" subtitle="Current clarification status by category">
          <div className="coverage-list">
            {["Business", "Technical", "Security", "Delivery", "Commercial", "SLA", "Compliance"].map((category) => {
              const count = requirements.filter((item) => item.category === category).length;
              return (
                <div key={category} className="coverage-row">
                  <span>{category}</span>
                  <div className="coverage-bar">
                    <div style={{ width: `${Math.min(100, count * 30 + 15)}%` }} />
                  </div>
                  <strong>{count}</strong>
                </div>
              );
            })}
          </div>
        </Card>

        <Card title="Missing Information Alerts" subtitle="Items that should be clarified before CPQ transfer">
          <div className="action-list">
            <div className="action-item warning">
              <div>
                <strong>Rollout timeline details are incomplete</strong>
                <span>Customer expects six months rollout, but phase-level go-live dates are missing.</span>
              </div>
            </div>
            <div className="action-item warning">
              <div>
                <strong>Security scope needs final confirmation</strong>
                <span>SASE is preferred for critical sites but not yet confirmed for all countries.</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
