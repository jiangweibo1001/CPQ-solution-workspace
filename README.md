# Solution Case Design Workspace Frontend

This is a runnable React + TypeScript MVP front-end for the **Telco B2B Solution Case Design Workspace**.

It is based on the PRD/HLD concepts:

- Solution case dashboard
- Requirement-first journey
- Multi-site management
- Site grouping
- Multiple solution options
- BOM & costing
- Vendor quote tracking
- Feasibility management
- Option comparison
- Customer selection
- CPQ transfer preview and validation

## Run locally

```bash
npm install
npm run dev
```

Then open the local Vite URL in your browser.

## Build

```bash
npm run build
```

## Main folders

```text
src/
  App.tsx
  main.tsx
  styles.css
  data/
    mockData.ts
  types/
    workspace.ts
  components/
    layout/
    common/
    workspace/
  pages/
```

## Notes

This is a front-end MVP with mock data. It is designed so a coding agent or development team can later connect it to backend APIs such as:

- CRM
- Product Catalog
- Vendor Quote System
- Service Qualification
- CPQ
