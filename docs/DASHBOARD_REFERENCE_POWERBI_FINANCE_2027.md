# Dashboard reference: "Finance — CFO Dashboard" (Power BI for Everyone, 2027 collection)

Source: https://www.powerbiforeveryone.co/pbfe2027templates/finance-template-2027 (reviewed 2026-12-12).
It is a commercial template (USD 177) with 18 report pages and 19 custom visuals, shown on the page with sample data.
**Use as design inspiration only.** Do not copy its screenshots, layouts pixel-for-pixel, text or the .pbiviz visuals into CityKart FP&A.
The preview images were saved locally in `reference_local/` (git-ignored, not committed). This note is our own summary.

## Common page anatomy (every page)
1. Left rail: Executive / P&L / Planning, then Balance sheet / Cash flow / Liquidity, then Receivables / Payables / Ratios.
2. Page title as a plain-language sentence ("Where the cash went.") with one grey line under it saying what to look at.
3. Sub-tabs inside a page (e.g. Statement | Drivers | Profitability) instead of more menu items.
4. Slicers top right: Entity, Reporting close month, Period (MTD / QTD / YTD).
5. Row of 4 KPI cards: value, vs budget/prior, a thin progress bar with target tick. One card is highlighted (dark fill).
6. One hero chart + one table or second chart. Every chart has a Chart | Table toggle.
7. Bottom strip of 3-4 short "so what" callouts with an icon (a CFO brief).

## The 18 pages and what each shows
| # | Page | Content | FP&A equivalent today |
|---|---|---|---|
| 1 | Executive overview | KPIs (revenue, EBITDA, net profit, cash), revenue vs budget area chart, revenue-to-profit waterfall, cash bridge, working capital donut, resilience ratios, CFO brief | Command Center |
| 2 | Executive priorities | open/overdue/approved actions, impact-vs-urgency scatter, decision queue table, review milestones | Exception Inbox |
| 3 | P&L statement | earnings statement table with budget/prior/variance/trend sparkline per line, "what changed" side cards | Management P&L |
| 4 | P&L drivers | budget-to-actual EBITDA waterfall, revenue gap split into price/volume/mix/FX, drivers by owner with severity | no (needs budget) |
| 5 | P&L profitability | margin KPIs, $100-of-revenue decomposition, segment economics bubble chart | Profitability |
| 6 | Planning: Budget | attainment, EBITDA gap, monthly performance, cost-centre variance, budget control table with status | blocked: budget month mapping |
| 7 | Planning: Forecast | forecast vs budget, forecast revision bridge, scenario compare, assumptions | not built |
| 8 | Balance sheet: Position | balance sheet with movement, assets vs funding stacked columns, current/quick ratio gauges | not built |
| 9 | Balance sheet: Assets & capital | capex, net debt, funding maturity, covenant headroom, investment portfolio | not built |
| 10 | Cash flow: Statement | operating/investing/financing/free cash flow, indirect statement, opening-to-closing waterfall | not built |
| 11 | Cash flow: Conversion | OCF margin, EBITDA-to-cash conversion, working-capital cycle (DSO/DIO/DPO), cash-release opportunities | Liquidity (partial) |
| 12 | Liquidity: Monthly | opening cash, next receipts/payments, lowest forecast cash, forward treasury chart, policy buffer | Liquidity |
| 13 | Liquidity: 13 weeks | weekly projection with stress case, scenario settings, cash schedule | not built |
| 14 | Receivables: Collections | open/overdue, ageing columns, overdue by customer, collection queue | n/a (retail, mostly cash) |
| 15 | Receivables: Invoices | invoice explorer with detail panel | n/a |
| 16 | Payables: Payments | open payables, supplier ageing, next four weeks' payments, payment priority table | Creditors |
| 17 | Payables: PO commitments | PO flow (ordered, received, invoiced), overdue delivery ageing, open PO table | not built |
| 18 | Ratios: Scorecard | metric table (actual, policy target, prior, status) plus analyst commentary | not built |

## Patterns worth adopting (our own wording, ranked)
1. **Sentence titles + one line of guidance** on every page. Cheap, high value for a CFO audience.
2. **KPI card = value + vs-comparison + progress bar with target tick**, one highlighted card per row.
3. **Chart | Table toggle** on every chart, so the numbers are always reachable.
4. **Variance bridge for profit** with price/volume/mix style drivers and an owner and severity per driver. Fits our drill-down idea.
5. **Scorecard table with Actual / Policy / Prior / Status** for ratios (current ratio, DPO, cash conversion). Needs defined policies from Finance.
6. **Bottom "CFO brief" strip** of three short callouts.
7. **Sub-tabs inside a page** to keep the left nav short.
8. **Payables page**: supplier ageing + next-four-weeks payment run + priority table. Matches our Creditors work.
9. **13-week cash with stress case**: only after bank and cash data are complete.

## Do not adopt as-is
- Receivables and invoice pages (CityKart is mostly cash/POS retail; B2B receivables are small).
- Any page whose numbers we cannot yet support: budget, forecast, balance sheet, cash flow statement, PO commitments.
  Showing an empty or invented page breaks our rule that nothing is labelled live unless reconciled.
- Teal/serif look: our own CityKart design system applies (see the citykart-ui skills).

## Data readiness for the pages above (from docs/GOLD_SOURCE_GAPS_*.md on branch `gold-postgres`)
Ready or close: P&L statement, profitability, creditors, store till cash.
Blocked: budget (month mapping), bank cash (no bank ledgers or lines), balance sheet and cash flow (creditor/bank legs missing), PO commitments (no source identified).
