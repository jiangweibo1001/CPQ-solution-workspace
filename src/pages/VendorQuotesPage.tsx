import { Plus, RefreshCw } from "lucide-react";
import { options, vendorRFQs } from "../data/mockData";
import { VendorRFQ } from "../types/workspace";
import { Badge } from "../components/common/Badge";
import { Button } from "../components/common/Button";
import { Card } from "../components/common/Card";
import { Column, DataTable } from "../components/common/DataTable";

export function VendorQuotesPage() {
  const columns: Column<VendorRFQ>[] = [
    { key: "id", header: "RFQ ID", render: (row) => <strong>{row.id}</strong> },
    { key: "option", header: "Option", render: (row) => options.find((item) => item.id === row.optionId)?.name ?? row.optionId },
    { key: "vendor", header: "Vendor", render: (row) => row.vendor },
    { key: "country", header: "Country", render: (row) => row.country },
    { key: "scope", header: "Scope", render: (row) => row.scope },
    { key: "due", header: "Response Due", render: (row) => row.requestedResponseDate },
    {
      key: "status",
      header: "Status",
      render: (row) => (
        <Badge tone={row.status === "Responded" || row.status === "Accepted" ? "green" : row.status === "Sent" ? "amber" : "gray"}>
          {row.status}
        </Badge>
      ),
    },
    { key: "validity", header: "Validity", render: (row) => row.validityDate ?? "-" },
    { key: "lines", header: "Lines", render: (row) => row.lineCount },
  ];

  return (
    <div className="page">
      <Card
        title="Vendor Quotes"
        subtitle="Create RFQs and track vendor / partner quotation results for BOM cost updates."
        actions={
          <>
            <Button variant="secondary"><RefreshCw size={16} /> Sync Results</Button>
            <Button variant="primary"><Plus size={16} /> Create RFQ</Button>
          </>
        }
      >
        <DataTable rows={vendorRFQs} columns={columns} />
      </Card>
    </div>
  );
}
