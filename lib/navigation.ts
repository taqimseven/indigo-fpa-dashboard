export const modules=[
 ["overview","Executive Overview","Performance at a glance","Overview"],
 ["profit-loss","Profit & Loss","Revenue, expenses and profitability","Financial statements"],
 ["cash-flow","Cash Flow","Sources and uses of cash","Financial statements"],
 ["balance-sheet","Balance Sheet","Assets, liabilities and equity","Financial statements"],
 ["budget","Budget vs Actual","Plan performance and variances","Performance"],
 ["ratios","Financial Ratios","Profitability, liquidity and leverage","Performance"],
 ["working-capital","Working Capital","Cash conversion and operating efficiency","Performance"],
 ["cost-analysis","Cost Analysis","Cost centers and unit economics","Performance"],
 ["forecasting","Financial Forecasting","Driver-based FY 2027 projections","Planning"],
 ["scenarios","Scenario Analysis","Compare downside, base and upside cases","Planning"],
 ["capital-budgeting","Capital Budgeting","Evaluate conventional project cash flows","Planning"],
 ["reports","Financial Reports","Monthly financial records and export","Reports"]
] as const;
export type ModuleId=typeof modules[number][0];
