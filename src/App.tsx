import { useState } from "react";
import { Sidebar } from "./components/layout/Sidebar";
import { TopBar } from "./components/layout/TopBar";
import { solutionCase } from "./data/mockData";
import { WorkspacePage } from "./types/workspace";
import { OverviewPage } from "./pages/OverviewPage";
import { RequirementsPage } from "./pages/RequirementsPage";
import { SitesPage } from "./pages/SitesPage";
import { SiteGroupsPage } from "./pages/SiteGroupsPage";
import { SolutionOptionsPage } from "./pages/SolutionOptionsPage";
import { BomCostingPage } from "./pages/BomCostingPage";
import { VendorQuotesPage } from "./pages/VendorQuotesPage";
import { FeasibilityPage } from "./pages/FeasibilityPage";
import { OptionComparisonPage } from "./pages/OptionComparisonPage";
import { CustomerSelectionPage } from "./pages/CustomerSelectionPage";
import { CPQTransferPage } from "./pages/CPQTransferPage";
import { ActivityPage } from "./pages/ActivityPage";

function renderPage(page: WorkspacePage) {
  switch (page) {
    case "overview":
      return <OverviewPage />;
    case "requirements":
      return <RequirementsPage />;
    case "sites":
      return <SitesPage />;
    case "siteGroups":
      return <SiteGroupsPage />;
    case "options":
      return <SolutionOptionsPage />;
    case "bom":
      return <BomCostingPage />;
    case "vendorQuotes":
      return <VendorQuotesPage />;
    case "feasibility":
      return <FeasibilityPage />;
    case "comparison":
      return <OptionComparisonPage />;
    case "selection":
      return <CustomerSelectionPage />;
    case "cpqTransfer":
      return <CPQTransferPage />;
    case "activity":
      return <ActivityPage />;
    default:
      return <OverviewPage />;
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<WorkspacePage>("overview");

  return (
    <div className="app-shell">
      <Sidebar activePage={activePage} onChangePage={setActivePage} />
      <main className="main-panel">
        <TopBar solutionCase={solutionCase} />
        {renderPage(activePage)}
      </main>
    </div>
  );
}
