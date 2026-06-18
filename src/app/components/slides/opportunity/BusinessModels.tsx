import { Page, Kicker, PageTitle, Lede, SectionLabel, themes } from "../primitives";
import { TrendingUp } from "lucide-react";

const theme = themes.amber;

const models = [
  {
    n: 1,
    name: "CPO Owner-Operator",
    example: "CHARGE, EVgo",
    desc: "Own and operate charging infrastructure. Highest margin per kWh but most capex-intensive. Requires DFI financing for viable economics. Best for highway anchor sites.",
    pros: ["Highest gross margin (60–75%)", "Full control over customer experience", "Asset on balance sheet"],
    cons: ["Highest capex (R5.5M–R9.3M/site)", "Grid + load shedding risk", "Slow to scale without DFI"],
    fit: "SA anchor highway sites (DFI-financed)",
    recommended: true,
  },
  {
    n: 2,
    name: "SaaS / Network Platform",
    example: "ChargePoint, GridCars",
    desc: "Software platform for CPO operators — white-label network management, roaming, billing. Recurring SaaS revenue. Lower capex but depends on hardware operator partners.",
    pros: ["Asset-light, high recurring margin", "Scales without capex", "82% Fortune 50 penetration (ChargePoint model)"],
    cons: ["Revenue dependent on partner deployment pace", "Lower absolute revenue per site", "Requires operator ecosystem to build"],
    fit: "Corporate campuses, malls, hotel chains",
    recommended: true,
  },
  {
    n: 3,
    name: "White-Label Franchise CPO",
    example: "ChargePoint white-label",
    desc: "License WesBank's EV brand, financing products and charging-as-a-service to retail partners (malls, hotels, dealer forecourts). Partners own hardware, WesBank earns per-kWh fee.",
    pros: ["Network density without capex", "Dealer and retail partner distribution", "Financing cross-sell at every touch point"],
    cons: ["Lower revenue per site vs owner-operator", "Brand consistency requires partner management", "Dependent on partner capex decisions"],
    fit: "Dealer network, retail parks, hospitality",
    recommended: false,
  },
  {
    n: 4,
    name: "OEM-Backed Destination Charging",
    example: "BMW ChargeNow, Tesla Supercharger",
    desc: "Charging infrastructure funded as part of OEM EV financing partnership. OEM co-funds chargers to support EV sales. Destination charging at dealerships and hotels.",
    pros: ["OEM co-investment reduces WesBank capex", "Deepens OEM financing partnership", "Captures finance + charging revenue"],
    cons: ["OEM-dependent, single-brand risk", "Lower charger utilisation (destination, not highway)", "Less flexibility in pricing/network design"],
    fit: "OEM EV financing partnerships (BMW, Volvo, BYD)",
    recommended: false,
  },
  {
    n: 5,
    name: "B2B Battery-Swap Fleet",
    example: "Ampersand, SPIRO (Africa)",
    desc: "Swap-station model for commercial fleets (delivery, logistics, e-motorcycles). <3-minute swap vs 30–60 minute charging. Dominant model for 2/3-wheel fleets in Africa.",
    pros: ["Zero downtime for fleet operators", "Proven model across Africa (SPIRO 12K+ vehicles)", "B2B subscription = predictable revenue"],
    cons: ["Only viable for standardised battery format fleets", "Not applicable to consumer 4-wheel EVs", "Requires battery standardisation with OEMs"],
    fit: "Last-mile delivery and e-motorcycle fleets",
    recommended: false,
  },
];

const siteEconomics = [
  { label: "DC fast charger hardware (2× 100kW)", value: "R1.2M–R1.8M" },
  { label: "Solar 200kWp + battery 400kWh", value: "R3.5M–R6.0M" },
  { label: "Civil works & grid connection", value: "R800K–R1.5M" },
  { label: "Total off-grid site capex", value: "R5.5M–R9.3M", bold: true },
  { label: "Annual revenue @ 25% utilisation", value: "~R3.2M/yr", green: true },
  { label: "Annual revenue @ 15% utilisation", value: "~R1.9M/yr" },
  { label: "Gross margin (off-grid solar)", value: "65–72%", green: true },
  { label: "EBITDA margin", value: "55–65%" },
  { label: "Payback period — unlevered", value: "4–6 years" },
  { label: "Payback period — DBSA financed", value: "2.5–3.5 years", green: true },
];

export default function BusinessModelsPage() {
  return (
    <Page theme={theme}>
      <Kicker theme={theme}>Section 5 — Market entry &amp; opportunity</Kicker>
      <PageTitle>Business models &amp; economics</PageTitle>
      <Lede>
        Five business model archetypes exist in EV charging. The recommended SA entry model is a
        hybrid: own/operate 5–10 DFI-financed anchor highway sites (CPO) plus white-label
        charging-as-a-service to corporate campuses and retail partners. This diversifies revenue,
        builds network density faster and creates a positive utilisation flywheel.
      </Lede>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {models.map((m) => (
          <div
            key={m.n}
            className={`bg-white/[0.04] border rounded-xl p-5 ${
              m.recommended ? "border-amber-400/30" : "border-white/10"
            }`}
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <span className="text-[9px] font-bold text-amber-400 uppercase">Model {m.n}</span>
                <h3 className="text-sm font-semibold mt-0.5">{m.name}</h3>
              </div>
              {m.recommended && (
                <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-400/20 shrink-0 ml-2">
                  Recommended
                </span>
              )}
            </div>
            <p className="text-[10px] text-gray-500 mb-2">e.g. {m.example}</p>
            <p className="text-xs text-gray-400 mb-3">{m.desc}</p>
            <div className="text-[10px] text-amber-300 border-t border-white/5 pt-3">
              <span className="font-semibold">SA fit: </span>{m.fit}
            </div>
          </div>
        ))}
      </div>

      <SectionLabel theme={theme}>Off-grid highway site economics (CPO owner-operator)</SectionLabel>
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white/[0.04] border border-white/10 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className={`w-4 h-4 ${theme.kicker}`} />
            <span className="text-xs font-semibold">CHARGE benchmark · 2× 100kW DC · off-grid solar</span>
          </div>
          <div className="space-y-2">
            {siteEconomics.map((row) => (
              <div
                key={row.label}
                className={`flex justify-between text-xs py-1.5 border-b border-white/5 last:border-0 ${
                  row.bold ? "font-semibold text-white" : "text-gray-400"
                }`}
              >
                <span>{row.label}</span>
                <span className={row.green ? "text-emerald-300 font-medium" : row.bold ? "text-amber-300" : ""}>
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-amber-500/10 border border-amber-400/20 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-amber-300 mb-3">Recommended entry: Hybrid CPO + White-Label</h3>
          <ul className="space-y-3">
            {[
              "Own/operate 5–10 anchor highway sites (N1, N2, N4, N3) funded via DBSA/IDC facility",
              "White-label charging-as-a-service to corporate campuses, malls and hotel chains",
              "Diversifies revenue across per-kWh (CPO) and SaaS fee (white-label) streams",
              "Builds network density faster than CPO-only — positive utilisation flywheel",
              "Corporate white-label integrates with WesBank fleet financing cross-sell",
              "Off-grid solar non-negotiable at all sites — 8–12 hours battery backup minimum",
            ].map((item, i) => (
              <li key={i} className="flex gap-2 text-xs text-gray-300">
                <span className="text-amber-400 shrink-0 mt-0.5">▸</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Page>
  );
}
