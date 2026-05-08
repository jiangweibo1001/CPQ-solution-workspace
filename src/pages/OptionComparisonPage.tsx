import { FileText, Star } from "lucide-react";
import { options } from "../data/mockData";
import { money, percent } from "../utils/format";
import { Badge } from "../components/common/Badge";
import { Button } from "../components/common/Button";
import { Card } from "../components/common/Card";

export function OptionComparisonPage() {
  const rows = [
    { label: "Commercial Positioning", getValue: (id: string) => options.find((o) => o.id === id)?.type },
    { label: "Sites Covered", getValue: (id: string) => {
      const o = options.find((item) => item.id === id);
      return o ? `${o.sitesCovered}/${o.totalSites}` : "-";
    }},
    { label: "SLA", getValue: (id: string) => options.find((o) => o.id === id)?.slaLevel },
    { label: "Security", getValue: (id: string) => options.find((o) => o.id === id)?.securityLevel },
    { label: "Resilience", getValue: (id: string) => options.find((o) => o.id === id)?.resilience },
    { label: "Delivery Timeline", getValue: (id: string) => options.find((o) => o.id === id)?.deliveryTimeline },
    { label: "NRC", getValue: (id: string) => money(options.find((o) => o.id === id)?.nrc ?? 0) },
    { label: "MRC", getValue: (id: string) => money(options.find((o) => o.id === id)?.mrc ?? 0) },
    { label: "Margin", getValue: (id: string) => percent(options.find((o) => o.id === id)?.marginPercent ?? 0) },
    { label: "Risk", getValue: (id: string) => options.find((o) => o.id === id)?.risk },
  ];

  return (
    <div className="page">
      <Card
        title="Option Comparison"
        subtitle="Compare options by price, cost, SLA, security, resilience, risk, and timeline."
        actions={
          <>
            <Button variant="secondary"><Star size={16} /> Mark Recommended</Button>
            <Button variant="primary"><FileText size={16} /> Generate Customer View</Button>
          </>
        }
      >
        <div className="comparison-table-wrap">
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Dimension</th>
                {options.map((option) => (
                  <th key={option.id}>
                    <div className="comparison-option-head">
                      <strong>{option.name}</strong>
                      {option.recommended && <Badge tone="green">Recommended</Badge>}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label}>
                  <td>{row.label}</td>
                  {options.map((option) => (
                    <td key={option.id}>{row.getValue(option.id)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
