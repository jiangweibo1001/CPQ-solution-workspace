import { Clock3 } from "lucide-react";
import { Card } from "../components/common/Card";
import { Badge } from "../components/common/Badge";

const activities = [
  { time: "2026-05-08 09:45", actor: "Sarah Lee", action: "Created customer-facing option comparison", type: "Document" },
  { time: "2026-05-08 09:20", actor: "Daniel Wong", action: "Updated Option B BOM and mapped SD-WAN Edge Large to CPQ product offering", type: "BOM" },
  { time: "2026-05-07 18:30", actor: "Japan Field Partner", action: "RFQ response pending for onsite installation", type: "RFQ" },
  { time: "2026-05-07 14:00", actor: "System", action: "Feasibility result received for Singapore HQ", type: "Feasibility" },
  { time: "2026-05-07 11:15", actor: "Sarah Lee", action: "Imported 80 customer sites from RFP workbook", type: "Site Import" },
];

export function ActivityPage() {
  return (
    <div className="page">
      <Card title="Activity & Audit Trail" subtitle="Track changes to requirements, sites, options, BOM, RFQs, and CPQ transfer.">
        <div className="timeline">
          {activities.map((item, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-icon"><Clock3 size={16} /></div>
              <div>
                <div className="timeline-head">
                  <strong>{item.action}</strong>
                  <Badge tone="gray">{item.type}</Badge>
                </div>
                <p>{item.actor} • {item.time}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
