import { Page, Kicker, PageTitle, Lede, SectionLabel, themes } from "../primitives";
import { Factory, Map, BarChart3, Leaf, Cpu } from "lucide-react";

const theme = themes.violet;

const segments = [
  { name: "SME fleets", detail: "Delivery, security, sales force, last-mile logistics", size: "~50,000 commercial vehicles", priority: "High", why: "Predictable routes eliminate range anxiety. Clear fuel cost ROI. ESG pressure from enterprise customers.", color: "text-violet-300" },
  { name: "Enterprise fleets", detail: "Corporates with ESG mandates, mining/logistics, government", size: "~20,000+ vehicles", priority: "High", why: "Board-level ESG commitments. Carbon reporting obligations. Largest individual fleet sizes.", color: "text-amber-300" },
  { name: "Mobility platforms", detail: "Ride-hailing, car-sharing, subscription mobility", size: "Growing", priority: "Medium", why: "High-utilisation vehicles benefit most from lower running costs. Subscription model aligns with fleet financing.", color: "text-sky-300" },
];

const platformServices = [
  {
    icon: Map,
    title: "Fleet transition consulting",
    detail: "Total cost of ownership (TCO) analysis comparing EV vs ICE fleet. Route profiling and charging feasibility assessment. Phased migration roadmap by vehicle class and route type.",
  },
  {
    icon: Factory,
    title: "Charging depot financing",
    detail: "Infrastructure capex loans for on-site depot charging. Solar + battery storage financing for grid-independent depots. Installation project management via charging network partners.",
  },
  {
    icon: Cpu,
    title: "Telematics & battery analytics",
    detail: "Real-time battery health monitoring across fleet. Predictive maintenance alerts to prevent unexpected downtime. Battery degradation data feeds into residual value models.",
  },
  {
    icon: Leaf,
    title: "Carbon reporting & ESG",
    detail: "CO₂ avoided calculation per fleet vehicle. Green asset portfolio reporting for ESG disclosure. Carbon credit tracking and monetisation (ceded to WesBank model).",
  },
  {
    icon: BarChart3,
    title: "Fleet energy optimisation",
    detail: "Smart charging scheduling to minimise peak tariff exposure. Off-peak charging time windows programmed per depot. Vehicle-to-Grid (V2G) opportunity tracking as technology matures.",
  },
  {
    icon: Factory,
    title: "Fleet financing products",
    detail: "EV-specific fleet finance with DIC reduction via GTSY DFI funding. Guaranteed Future Value for fleet residual risk management. Flexible contract terms aligned to fleet replacement cycles.",
  },
];

const kpis = [
  { metric: "Fleet CO₂ avoided", unit: "tonnes/year per fleet" },
  { metric: "Depot charging uptime", unit: "% availability SLA" },
  { metric: "Fleet EV conversion rate", unit: "% of eligible vehicles" },
  { metric: "TCO saving vs ICE", unit: "R/km over contract term" },
  { metric: "Fleet financing cross-sell", unit: "products per fleet customer" },
  { metric: "Carbon credits generated", unit: "credits/year per book" },
];

export default function FleetElectrificationPage() {
  return (
    <Page theme={theme}>
      <Kicker theme={theme}>Section 4 — WesBank EV strategy</Kicker>
      <PageTitle>Fleet electrification platform</PageTitle>
      <Lede>
        Fleets are the commercial gateway to SA EV adoption. Predictable routes eliminate range
        anxiety. ESG mandates create urgency. And fleet operators are creditworthy B2B counterparties
        with large, financed asset bases. WesBank's fleet relationships and balance sheet are
        purpose-built for this opportunity.
      </Lede>

      <SectionLabel theme={theme}>Target fleet segments</SectionLabel>
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        {segments.map((s) => (
          <div key={s.name} className="bg-white/[0.04] border border-white/10 rounded-xl p-5">
            <div className="flex items-center justify-between mb-2">
              <h3 className={`text-sm font-semibold ${s.color}`}>{s.name}</h3>
              <span className={`text-[9px] px-2 py-0.5 rounded-full font-medium ${
                s.priority === "High" ? "bg-emerald-500/10 text-emerald-300" : "bg-amber-500/10 text-amber-300"
              }`}>{s.priority} priority</span>
            </div>
            <p className="text-xs text-gray-400 mb-2">{s.detail}</p>
            <p className="text-[10px] text-gray-500 mb-3">Est. fleet size: {s.size}</p>
            <p className="text-xs text-gray-300 border-t border-white/5 pt-3">{s.why}</p>
          </div>
        ))}
      </div>

      <SectionLabel theme={theme}>Fleet electrification platform services</SectionLabel>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {platformServices.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.title} className="bg-white/[0.04] border border-white/10 rounded-xl p-5">
              <div className="w-8 h-8 rounded-lg bg-violet-500/15 flex items-center justify-center mb-3">
                <Icon className="w-4 h-4 text-violet-300" />
              </div>
              <h3 className="text-xs font-semibold mb-2">{s.title}</h3>
              <p className="text-xs text-gray-400">{s.detail}</p>
            </div>
          );
        })}
      </div>

      <SectionLabel theme={theme}>Fleet platform KPIs</SectionLabel>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {kpis.map((k) => (
          <div key={k.metric} className="flex items-center gap-3 bg-white/[0.03] border border-white/8 rounded-xl px-4 py-3">
            <span className="text-violet-400 shrink-0">▸</span>
            <div>
              <p className="text-xs font-medium text-white">{k.metric}</p>
              <p className="text-[10px] text-gray-500">{k.unit}</p>
            </div>
          </div>
        ))}
      </div>
    </Page>
  );
}
