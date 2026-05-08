import { ShieldCheck } from "lucide-react";
import { feasibilityResults, options, sites } from "../data/mockData";
import { FeasibilityResult } from "../types/workspace";
import { Badge } from "../components/common/Badge";
import { Button } from "../components/common/Button";
import { Card } from "../components/common/Card";
import { Column, DataTable } from "../components/common/DataTable";

export function FeasibilityPage() {
  const columns: Column<FeasibilityResult>[] = [
    { key: "option", header: "Option", render: (row) => options.find((item) => item.id === row.optionId)?.name ?? row.optionId },
    { key: "site", header: "Site", render: (row) => sites.find((item) => item.id === row.siteId)?.name ?? row.siteId },
    { key: "type", header: "Type", render: (row) => <Badge tone="purple">{row.type}</Badge> },
    {
      key: "status",
      header: "Status",
      render: (row) => (
        <Badge tone={row.status === "Feasible" ? "green" : row.status === "Pending" ? "amber" : "red"}>
          {row.status}
        </Badge>
      ),
    },
    {
      key: "severity",
      header: "Severity",
      render: (row) => (
        <Badge tone={row.severity === "Critical" || row.severity === "High" ? "red" : row.severity === "Medium" ? "amber" : "gray"}>
          {row.severity}
        </Badge>
      ),
    },
    { key: "detail", header: "Detail", render: (row) => row.detail },
  ];

  return (
    <div className="page">
      <Card
        title="Feasibility"
        subtitle="Track network, product, vendor, SLA, delivery, commercial, and compliance feasibility."
        actions={<Button variant="primary"><ShieldCheck size={16} /> Run Feasibility Check</Button>}
      >
        <DataTable rows={feasibilityResults} columns={columns} />
      </Card>
    </div>
  );
}
