# Indigo FP&A Dashboard

A Modern Fintech corporate finance and strategic planning dashboard template, built with Next.js, TypeScript, Tailwind CSS, Recharts and Framer Motion.

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)

Indigo combines an indigo–violet visual system with a deterministic fictional cement-manufacturing financial model. It is designed for portfolio demonstrations, financial planning education and reusable frontend development. No API keys, database or credentials are required.

> Important: This is an educational frontend simulation, not audited financial statements, real company data, tax advice, investment advice or a production ERP. Meridian Cement is a fictional demo organization. All figures are synthetic.

## Screenshots

Authentic screenshots captured from the running production application with Playwright and headless Chromium. No design mockups.

### Executive overview

![Executive overview](docs/screenshots/01-overview.png)

### Financial statements

![Profit and loss](docs/screenshots/02-profit-loss.png)
![Cash flow](docs/screenshots/03-cash-flow.png)
![Balance sheet](docs/screenshots/04-balance-sheet.png)

<details>
<summary>Performance, working capital and cost analysis</summary>

![Budget vs actual](docs/screenshots/05-budget.png)
![Financial ratios](docs/screenshots/06-ratios.png)
![Working capital](docs/screenshots/07-working-capital.png)
![Cost analysis](docs/screenshots/08-cost-analysis.png)

</details>

<details>
<summary>Forecasting, scenario analysis, capital budgeting and reports</summary>

![Financial forecasting](docs/screenshots/09-forecasting.png)
![Scenario analysis](docs/screenshots/10-scenarios.png)
![Capital budgeting](docs/screenshots/11-capital-budgeting.png)
![Financial reports](docs/screenshots/12-reports.png)

</details>

<details>
<summary>Dark mode and mobile layout</summary>

![Dark mode](docs/screenshots/13-dark-mode.png)
![Mobile layout](docs/screenshots/14-mobile.png)

</details>

## Features

| Module | Capabilities |
|---|---|
| Executive Overview | Revenue, EBITDA, net profit, cash balance, cost composition, budget and working capital |
| Profit & Loss | Revenue, COGS, gross profit, OPEX, EBITDA, depreciation, EBIT, interest, tax and net profit |
| Cash Flow | Indirect operating cash flow, investing and financing cash flow, opening and closing cash |
| Balance Sheet | Opening and closing balances, assets, liabilities, equity, reconciliation |
| Budget vs Actual | Revenue, COGS, OPEX and EBITDA variances with favorable/unfavorable classification |
| Financial Ratios | ROA, ROE, current ratio, total liabilities-to-equity and profitability trend |
| Working Capital | DSO, DIO, DPO, cash conversion cycle and monthly operating balances |
| Financial Forecasting | Adjustable revenue growth, COGS and OPEX ratios, monthly FY 2027 projections |
| Scenario Analysis | Pessimistic, base and optimistic assumptions and side-by-side outputs |
| Capital Budgeting | Editable initial investment, discount rate and five annual cash flows; NPV, IRR and payback |
| Cost Analysis | Five cost centers, cost mix, volume, operating and logistics cost per tonne |
| Financial Reports | FY/quarter period filter, month search, pagination, export all matching data to CSV |

## Quick start

Requirements: Node.js 22+ and npm. Node 24 was used for local testing.

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

```bash
npm run build
npm start
```

## Technology

- **Next.js 15 / React 19** — App Router with static routes.
- **TypeScript** — typed financial model, reusable components and page configuration.
- **Tailwind CSS** — semantic styling and custom responsive design tokens.
- **shadcn/ui-style components** — locally customized primitives using Radix Dialog/Slot, CVA, clsx and tailwind-merge. Not a complete upstream shadcn component suite.
- **Recharts** — tooltips, responsive area, bar and donut charts.
- **Lucide React** — icons.
- **Framer Motion** — subtle page transitions.
- **Playwright** and Node test runner — browser and financial-model tests.

Theme and period preferences are saved locally. Planning assumptions are intentionally page-local and can be reset. Each module supports a contextual CSV export; the overview exports monthly financial records. All currency values are IDR billion unless otherwise indicated (IDR per tonne, percentages, ratios, or days). The full period and four fiscal quarters are supported. Forecast/scenario modules always use FY 2026 as the base for FY 2027; capital budgeting models an independent five-year project.

## Model design and formula conventions

The deterministic dataset contains 12 months of fictional operating results in 2026. Volume is thousand tonnes; revenue, costs and statements are stored in IDR billion with full floating-point precision. Displayed financial numbers are rounded; tiny displayed rounding differences are possible.

The ledger begins with opening cash, accounts receivable, inventory, net property/plant/equipment, accounts payable, long-term borrowings and equity. Each monthly closing balance becomes the next opening balance.

- Revenue = volume × assumed unit selling price.
- COGS = raw materials + energy/production + logistics/distribution. OPEX = sales/marketing + administration. This placement of distribution cost is a demo classification convention.
- Gross profit = revenue − COGS; EBITDA = gross profit − OPEX; EBIT = EBITDA − depreciation; net profit = EBIT − interest − model tax.
- Model tax = 22% of positive pre-tax income, assumed paid in the period. Tax is illustrative, not a representation of an entity's applicable tax law.
- Operating cash flow = net profit + depreciation − increase in AR − increase in inventory + increase in AP. The model classifies interest and tax within operating cash flows. Investing cash flow = −capex. Financing cash flow = net borrowings − dividends.
- Closing cash = opening cash + CFO + CFI + CFF. Net PPE rolls forward by capex less depreciation. Equity rolls forward by net profit less dividends; debt rolls forward by net borrowings.
- Assets = cash + AR + inventory + net PPE. Liabilities = AP + debt. Assets = liabilities + equity, checked in tests. This simplified model assumes only AP is current; borrowings are all noncurrent and other accounts are omitted.
- Budget variance = actual − budget; positive revenue and EBITDA variance is favorable, negative cost variance is favorable. Variance % = variance / budget.
- ROA = period net profit / average assets; ROE = period net profit / average equity. These period returns are **not annualized**. Average balances are the mean of opening and closing balances.
- Current ratio = current assets / AP; DER = total liabilities / equity (explicit definition in this model).
- DSO = average AR / revenue × period days (all sales assumed credit); DIO = average inventory / COGS × period days; DPO = average AP / purchases × period days. Purchases = COGS + inventory increase, a simplified product-cost proxy. CCC = DSO + DIO − DPO.
- Cost per tonne = IDR billion costs / thousand-tonne volume × 1,000,000. Unit cost excludes depreciation, interest and tax.
- Forecast = FY 2026 monthly revenue × (1 + growth). COGS and OPEX are revenue shares, depreciation and interest remain at base values; tax is recomputed. Three fixed scenarios demonstrate downside/base/upside sensitivity.
- NPV = sum of each cash flow discounted at the selected annual rate, including time-zero investment. IRR uses bisection for conventional projects (one initial negative flow, subsequent nonnegative flows); unavailable values are shown as N/A. Undiscounted payback interpolates recovery within a year or returns Not reached.
- Ratios with zero denominator use zero in this fixed demo; real financial models should explicitly distinguish undefined ratios.

No external data or real company credentials are included. This is not a general ledger, compliance reporting system, or accounting/valuation service. Model assumptions should be replaced and validated before any business use.

## Project structure

```text
indigo-fpa-dashboard/
├── app/
│   ├── [module]/page.tsx
│   ├── globals.css
│   ├── icon.tsx
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── dashboard.tsx
│   └── ui/
├── lib/
│   ├── finance.ts
│   ├── navigation.ts
│   └── utils.ts
├── docs/screenshots/
├── tests/
├── .github/workflows/ci.yml
├── package.json
├── package-lock.json
├── README.md
└── LICENSE
```

To customize, adjust the financial seed and assumptions in `lib/finance.ts`, route metadata in `lib/navigation.ts`, and theme variables in `app/globals.css`. Reusable cards, tables, charts and inputs are located in `components/dashboard.tsx` and `components/ui/`.

## Testing

```bash
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

**Local verification:** TypeScript check and production build passed; 9/9 unit tests and 4/4 Chromium end-to-end scenarios passed. All 12 module routes rendered successfully.

The E2E suite starts the production server and saves 14 real screenshots. Use `npx playwright install --with-deps chromium` in Linux CI. Set `CHROMIUM_EXECUTABLE` if using an already installed compatible Chromium. GitHub Actions runs typecheck, tests, build and browser checks and uploads screenshot artifacts.

## Deploy on Vercel

1. Create a public GitHub repository and upload the extracted files, preserving the folder tree, including dotfiles.
2. Import your repository into Vercel.
3. Choose the Next.js preset and the project root containing package.json.
4. Use default build settings; no environment variables are required.
5. Deploy and add the production URL to your GitHub repository.

The template is not pre-deployed; a Vercel account and repository access are required.

## Publish to GitHub

Create an empty repo named `indigo-fpa-dashboard` and run these commands inside the extracted folder:

```bash
git init
git add .
git commit -m "Initial release: Indigo FP&A dashboard"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/indigo-fpa-dashboard.git
git push -u origin main
```

Include docs/screenshots and .github/workflows. Exclude node_modules and build output. Suggested description: Modern fintech-inspired corporate finance and FP&A dashboard with integrated mock statements, financial ratios, forecasting and capital budgeting.

## License

MIT. See [LICENSE](LICENSE).
