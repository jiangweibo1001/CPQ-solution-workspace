export type WorkspacePage =
  | "overview"
  | "requirements"
  | "sites"
  | "siteGroups"
  | "options"
  | "bom"
  | "vendorQuotes"
  | "feasibility"
  | "comparison"
  | "selection"
  | "cpqTransfer"
  | "activity";

export type CaseStatus =
  | "Draft"
  | "Requirement Capturing"
  | "Solution Designing"
  | "Pending Feasibility"
  | "Pending Vendor Quote"
  | "Costing in Progress"
  | "Ready for Internal Review"
  | "Presented to Customer"
  | "Customer Selection Pending"
  | "Selected"
  | "Transferred to CPQ"
  | "Closed Won"
  | "Closed Lost"
  | "Cancelled";

export type Priority = "Critical" | "High" | "Medium" | "Low";
export type FeasibilityStatus = "Pending" | "Feasible" | "Partially Feasible" | "Not Feasible" | "Waiver Required";
export type OptionType = "Cost-Optimized" | "Recommended" | "Premium" | "Vendor Alternative";
export type OptionStatus = "Draft" | "In Design" | "Pending Costing" | "Costed" | "Internal Reviewed" | "Customer Visible" | "Presented" | "Selected" | "Rejected" | "Superseded";
export type CostSource = "Catalog" | "Vendor Quote" | "Manual Estimate" | "Benchmark";
export type ComponentType = "Access" | "CPE" | "License" | "Installation" | "Freight" | "Maintenance" | "Managed Service" | "Security" | "Professional Service";
export type RFQStatus = "Draft" | "Sent" | "Responded" | "Accepted" | "Rejected" | "Cancelled";
export type SelectionMode = "Single Option" | "Mixed by Site Group" | "Mixed by Site" | "Revised";
export type CPQTransferStatus = "Not Ready" | "Validated" | "Sent" | "Success" | "Failed";

export interface SolutionCase {
  id: string;
  name: string;
  customerName: string;
  opportunityId: string;
  status: CaseStatus;
  productDomain: string;
  currency: string;
  contractTermMonths: number;
  salesOwner: string;
  solutionArchitect: string;
  targetSubmissionDate: string;
  estimatedTCV: number;
  cpqQuoteId?: string;
}

export interface RequirementItem {
  id: string;
  category: "Business" | "Technical" | "Commercial" | "Security" | "SLA" | "Delivery" | "Compliance";
  title: string;
  description: string;
  priority: Priority;
  status: "Open" | "Clarified" | "Gap" | "Confirmed";
}

export interface CustomerSite {
  id: string;
  name: string;
  siteType: "HQ" | "Branch" | "Data Center" | "Retail" | "Warehouse";
  country: string;
  city: string;
  address: string;
  bandwidthRequirement: string;
  slaRequirement: "Standard" | "Enhanced" | "Premium";
  securityRequirement: "Basic" | "Managed Firewall" | "SASE";
  priority: Priority;
  feasibilityStatus: FeasibilityStatus;
  existingAccess: string;
  siteGroupId: string;
}

export interface SiteGroup {
  id: string;
  name: string;
  groupType: "Country" | "Criticality" | "Type" | "Phase" | "Custom";
  description: string;
}

export interface SolutionOption {
  id: string;
  name: string;
  type: OptionType;
  description: string;
  status: OptionStatus;
  customerVisible: boolean;
  recommended: boolean;
  sitesCovered: number;
  totalSites: number;
  slaLevel: "Standard" | "Enhanced" | "Premium";
  securityLevel: "Basic Firewall" | "Managed Firewall" | "SASE";
  resilience: "Medium" | "High" | "Very High";
  deliveryTimeline: string;
  nrc: number;
  mrc: number;
  nrcCost: number;
  mrcCost: number;
  marginPercent: number;
  risk: "Low" | "Medium" | "High";
}

export interface BomItem {
  id: string;
  optionId: string;
  siteId: string;
  componentType: ComponentType;
  productName: string;
  vendor: string;
  quantity: number;
  quoteRequired: boolean;
  costSource: CostSource;
  nrcCost: number;
  mrcCost: number;
  nrcPrice: number;
  mrcPrice: number;
  leadTimeDays: number;
  cpqProductOfferingId?: string;
  status: "Draft" | "Pending Quote" | "Costed" | "Approved" | "Mapped";
}

export interface VendorRFQ {
  id: string;
  optionId: string;
  vendor: string;
  country: string;
  scope: string;
  requestedResponseDate: string;
  status: RFQStatus;
  currency: string;
  validityDate?: string;
  lineCount: number;
}

export interface FeasibilityResult {
  id: string;
  optionId: string;
  siteId: string;
  type: "Network" | "Product" | "Vendor" | "SLA" | "Delivery" | "Commercial" | "Compliance";
  status: FeasibilityStatus;
  severity: "Low" | "Medium" | "High" | "Critical";
  detail: string;
}

export interface CustomerSelection {
  mode: SelectionMode;
  summary: string;
  selectedGroups: Array<{
    siteGroupId: string;
    optionId: string;
  }>;
  status: "Draft" | "Reviewed" | "Locked" | "Transferred";
}

export interface CPQTransferValidation {
  id: string;
  label: string;
  status: "Passed" | "Warning" | "Failed";
  detail: string;
}
