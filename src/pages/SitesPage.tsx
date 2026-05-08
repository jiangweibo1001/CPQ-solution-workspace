import { Edit3, FileSpreadsheet, Plus } from "lucide-react";
import { sites } from "../data/mockData";
import { CustomerSite } from "../types/workspace";
import { Badge } from "../components/common/Badge";
import { Button } from "../components/common/Button";
import { Card } from "../components/common/Card";
import { Column, DataTable } from "../components/common/DataTable";

export function SitesPage() {
  const columns: Column<CustomerSite>[] = [
    { key: "name", header: "Site", render: (row) => <strong>{row.name}</strong> },
    { key: "location", header: "Location", render: (row) => `${row.city}, ${row.country}` },
    { key: "type", header: "Type", render: (row) => <Badge tone="purple">{row.siteType}</Badge> },
    {
      key: "priority",
      header: "Priority",
      render: (row) => (
        <Badge tone={row.priority === "Critical" ? "red" : row.priority === "High" ? "amber" : "gray"}>
          {row.priority}
        </Badge>
      ),
    },
    { key: "bandwidth", header: "Bandwidth", render: (row) => row.bandwidthRequirement },
    { key: "sla", header: "SLA", render: (row) => row.slaRequirement },
    { key: "security", header: "Security", render: (row) => row.securityRequirement },
    {
      key: "feasibility",
      header: "Feasibility",
      render: (row) => (
        <Badge
          tone={
            row.feasibilityStatus === "Feasible"
              ? "green"
              : row.feasibilityStatus === "Pending"
              ? "amber"
              : "red"
          }
        >
          {row.feasibilityStatus}
        </Badge>
      ),
    },
    { key: "actions", header: "", render: () => <Button variant="ghost"><Edit3 size={14} /></Button>, width: "60px" },
  ];

  return (
    <div className="page">
      <Card
        title="Customer Sites"
        subtitle="Manage multi-site scope, requirements, feasibility, and option coverage."
        actions={
          <>
            <Button variant="secondary"><FileSpreadsheet size={16} /> Import Sites</Button>
            <Button variant="primary"><Plus size={16} /> Add Site</Button>
          </>
        }
      >
        <DataTable rows={sites} columns={columns} />
      </Card>
    </div>
  );
}
