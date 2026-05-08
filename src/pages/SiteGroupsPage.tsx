import { Layers, Plus } from "lucide-react";
import { siteGroups, sites } from "../data/mockData";
import { SiteGroup } from "../types/workspace";
import { Badge } from "../components/common/Badge";
import { Button } from "../components/common/Button";
import { Card } from "../components/common/Card";
import { Column, DataTable } from "../components/common/DataTable";

export function SiteGroupsPage() {
  const columns: Column<SiteGroup>[] = [
    { key: "name", header: "Site Group", render: (row) => <strong>{row.name}</strong> },
    { key: "type", header: "Type", render: (row) => <Badge tone="blue">{row.groupType}</Badge> },
    { key: "description", header: "Description", render: (row) => row.description },
    { key: "siteCount", header: "Loaded Sites", render: (row) => sites.filter((site) => site.siteGroupId === row.id).length },
    { key: "action", header: "", render: () => <Button variant="ghost"><Layers size={14} /> Manage</Button> },
  ];

  return (
    <div className="page">
      <Card
        title="Site Groups"
        subtitle="Group sites by country, criticality, type, rollout phase, or custom business logic."
        actions={<Button variant="primary"><Plus size={16} /> Create Group</Button>}
      >
        <DataTable rows={siteGroups} columns={columns} />
      </Card>
    </div>
  );
}
