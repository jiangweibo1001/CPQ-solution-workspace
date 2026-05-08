import { Calculator, Send, Upload } from "lucide-react";
import { bomItems, options, sites } from "../data/mockData";
import { BomItem } from "../types/workspace";
import { money, percent } from "../utils/format";
import { Badge } from "../components/common/Badge";
import { Button } from "../components/common/Button";
import { Card } from "../components/common/Card";
import { Column, DataTable } from "../components/common/DataTable";

export function BomCostingPage() {
  const columns: Column<BomItem>[] = [
    { key: "option", header: "Option", render: (row) => options.find((item) => item.id === row.optionId)?.name ?? row.optionId },
    { key: "site", header: "Site", render: (row) => sites.find((item) => item.id === row.siteId)?.name ?? row.siteId },
    { key: "component", header: "Component", render: (row) => <Badge tone="blue">{row.componentType}</Badge> },
    { key: "product", header: "Product / SKU", render: (row) => <strong>{row.productName}</strong> },
    { key: "vendor", header: "Vendor", render: (row) => row.vendor },
    {
      key: "quoteRequired",
      header: "Quote Required",
      render: (row) => <Badge tone={row.quoteRequired ? "amber" : "gray"}>{row.quoteRequired ? "Yes" : "No"}</Badge>,
    },
    { key: "costSource", header: "Cost Source", render: (row) => <Badge tone="purple">{row.costSource}</Badge> },
    { key: "cost", header: "Cost", render: (row) => `${money(row.nrcCost)} NRC / ${money(row.mrcCost)} MRC` },
    { key: "price", header: "Price", render: (row) => `${money(row.nrcPrice)} NRC / ${money(row.mrcPrice)} MRC` },
    {
      key: "margin",
      header: "Margin",
      render: (row) => {
        const revenue = row.nrcPrice + row.mrcPrice * 36;
        const cost = row.nrcCost + row.mrcCost * 36;
        return percent(((revenue - cost) / revenue) * 100);
      },
    },
    {
      key: "mapping",
      header: "CPQ Mapping",
      render: (row) => (
        <Badge tone={row.cpqProductOfferingId ? "green" : "red"}>
          {row.cpqProductOfferingId ? "Mapped" : "Missing"}
        </Badge>
      ),
    },
  ];

  return (
    <div className="page">
      <Card
        title="BOM & Costing"
        subtitle="Manage solution components, costs, prices, margins, and CPQ mapping."
        actions={
          <>
            <Button variant="secondary"><Upload size={16} /> Import BOM</Button>
            <Button variant="secondary"><Calculator size={16} /> Recalculate</Button>
            <Button variant="primary"><Send size={16} /> Create RFQ</Button>
          </>
        }
      >
        <DataTable rows={bomItems} columns={columns} />
      </Card>
    </div>
  );
}
