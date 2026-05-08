import { Bell, Search, UserRound } from "lucide-react";
import { SolutionCase } from "../../types/workspace";
import { money } from "../../utils/format";
import { Badge } from "../common/Badge";
import { Button } from "../common/Button";

interface TopBarProps {
  solutionCase: SolutionCase;
}

export function TopBar({ solutionCase }: TopBarProps) {
  return (
    <header className="topbar">
      <div>
        <div className="eyebrow">Solution Case {solutionCase.id}</div>
        <h1>{solutionCase.name}</h1>
        <div className="topbar-meta">
          <span>{solutionCase.customerName}</span>
          <span>•</span>
          <span>{solutionCase.productDomain}</span>
          <span>•</span>
          <span>{solutionCase.contractTermMonths} months</span>
        </div>
      </div>

      <div className="topbar-actions">
        <div className="search-box">
          <Search size={16} />
          <input placeholder="Search sites, BOM, options..." />
        </div>
        <Badge tone="amber">{solutionCase.status}</Badge>
        <div className="metric-pill">
          <span>Est. TCV</span>
          <strong>{money(solutionCase.estimatedTCV, solutionCase.currency)}</strong>
        </div>
        <Button variant="ghost" aria-label="Notifications">
          <Bell size={18} />
        </Button>
        <Button variant="ghost" aria-label="User">
          <UserRound size={18} />
        </Button>
      </div>
    </header>
  );
}
