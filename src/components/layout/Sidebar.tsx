import {
  Activity,
  BarChart3,
  ClipboardList,
  FileText,
  GitCompare,
  Layers,
  LayoutDashboard,
  MapPinned,
  Network,
  PackageCheck,
  Send,
  ShieldCheck,
  ShoppingCart,
  Users,
} from "lucide-react";
import { WorkspacePage } from "../../types/workspace";
import { cx } from "../../utils/format";

interface SidebarProps {
  activePage: WorkspacePage;
  onChangePage: (page: WorkspacePage) => void;
}

const navItems: Array<{ page: WorkspacePage; label: string; icon: React.ComponentType<{ size?: number }> }> = [
  { page: "overview", label: "Overview", icon: LayoutDashboard },
  { page: "requirements", label: "Requirements", icon: ClipboardList },
  { page: "sites", label: "Sites", icon: MapPinned },
  { page: "siteGroups", label: "Site Groups", icon: Users },
  { page: "options", label: "Solution Options", icon: Layers },
  { page: "bom", label: "BOM & Costing", icon: PackageCheck },
  { page: "vendorQuotes", label: "Vendor Quotes", icon: Send },
  { page: "feasibility", label: "Feasibility", icon: ShieldCheck },
  { page: "comparison", label: "Option Comparison", icon: GitCompare },
  { page: "selection", label: "Customer Selection", icon: BarChart3 },
  { page: "cpqTransfer", label: "CPQ Transfer", icon: ShoppingCart },
  { page: "activity", label: "Activity", icon: Activity },
];

export function Sidebar({ activePage, onChangePage }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">
          <Network size={20} />
        </div>
        <div>
          <div className="brand-title">Solution Case</div>
          <div className="brand-subtitle">Design Workspace</div>
        </div>
      </div>

      <nav className="nav-list">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.page}
              className={cx("nav-item", activePage === item.page && "nav-item-active")}
              onClick={() => onChangePage(item.page)}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
