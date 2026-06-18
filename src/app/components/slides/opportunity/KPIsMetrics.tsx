import { Page, Kicker, PageTitle, Lede, SectionLabel, themes } from "../primitives";
import { TrendingUp, Users, Settings, Leaf, ShieldCheck } from "lucide-react";

const theme = themes.amber;

const kpiGroups = [
  {
    icon: TrendingUp,
    title: "Financial KPIs",
    color: "text-amber-300",
    bg: "bg-amber-500/15",
    kpis: [
      { name: "EV finance book growth", unit: "R-value & % of total book", target: "5% of book by end Phase 1; 15% by 2027" },
      { name: "Net interest margin", unit: "bps on EV book", target: "NIM preservation vs ICE book — DFI 15bps advantage offsets risk premium" },
      { name: "Subscription revenue", unit: "R/month recurring", target: "Launch in Phase 2; target R20M ARR by 2027" },
      { name: "Cross-sell revenue", unit: "Products per EV customer", target: "2.5+ products per EV customer (vs 1.8 ICE average)" },
      { name: "Carbon credit revenue", unit: "R/year", target: "Positive contribution from Phase 2 book scale" },
    ],
  },
  {
    icon: Users,
    title: "Customer KPIs",
    color: "text-sky-300",
    bg: "bg-sky-500/15",
    kpis: [
      { name: "EV customer acquisition", unit: "# new EV finance clients/month", target: "50/month Phase 1 → 250/month Phase 2" },
      { name: "Customer lifetime value", unit: "R-value per EV client", target: "+35% vs ICE baseline from ecosystem revenue" },
      { name: "Digital engagement rate", unit: "% of EV clients using app/portal", target: "70%+ within 90 days of origination" },
      { name: "Net Promoter Score (NPS)", unit: "EV segment NPS", target: "NPS >65 (vs industry ~40) from ecosystem experience" },
      { name: "Fleet advisory conversion", unit: "% fleet prospects → clients", target: "20%+ conversion from TCO analysis → finance mandate" },
    ],
  },
  {
    icon: Settings,
    title: "Operational KPIs",
    color: "text-teal-300",
    bg: "bg-teal-500/15",
    kpis: [
      { name: "EV loan approval turnaround", unit: "Hours from application to decision", target: "< 4 hours via digital EV scoring model" },
      { name: "Charger installation turnaround", unit: "Days from finance approval to live charger", target: "< 14 working days (partner SLA)" },
      { name: "Fleet depot uptime", unit: "% charging availability at depot", target: ">97% uptime (8-hr battery backup SLA)" },
      { name: "Battery assurance claims rate", unit: "% of insured EV fleet", target: "< 2% in first 36 months (model-validated)" },
      { name: "EV book data completeness", unit: "% with telematics / battery feed", target: "85%+ within 12 months of product launch" },
    ],
  },
  {
    icon: Leaf,
    title: "ESG KPIs",
    color: "text-emerald-300",
    bg: "bg-emerald-500/15",
    kpis: [
      { name: "CO₂ emissions avoided", unit: "Tonnes/year across EV book", target: "Report from Phase 1; target 10,000t/yr by 2028" },
      { name: "Green asset portfolio %", unit: "% of total financed book", target: "5% Phase 1 → 20% by 2030 (DFI use-of-proceeds)" },
      { name: "Renewable charging penetration", unit: "% of WesBank EV book on off-grid solar", target: "Target 60%+ via CHARGE + partner network" },
      { name: "TCFD-aligned EV reporting", unit: "Qualitative", target: "Annual EV transition disclosure from FY2026" },
      { name: "Carbon credit pool generated", unit: "Credits/year", target: "Scale from Phase 2; monetise from Phase 3" },
    ],
  },
  {
    icon: ShieldCheck,
    title: "Risk KPIs",
    color: "text-rose-300",
    bg: "bg-rose-500/15",
    kpis: [
      { name: "EV residual value variance", unit: "Actual vs modelled RV at settlement", target: "< ±5% variance (model accuracy threshold)" },
      { name: "Battery degradation claims", unit: "Claims as % of battery-assured book", target: "< 1.5% — validated by proprietary analytics" },
      { name: "EV segment default rate", unit: "NPL % by segment", target: "Monitor separately; premium segment < 1%" },
      { name: "Charging infrastructure concentration", unit: "% of EV book in single-provider network", target: "No single network > 40% of book exposure" },
      { name: "Model refresh cadence", unit: "RV / battery model update frequency", target: "Quarterly review; annual full rebuild" },
    ],
  },
];

const governanceItems = [
  { cadence: "Monthly", owner: "EV Product Head", scope: "Customer acquisition, book growth, NPS" },
  { cadence: "Quarterly", owner: "CRO", scope: "RV variance, NPL, battery claims, model accuracy" },
  { cadence: "Quarterly", owner: "ESG Lead", scope: "CO₂ avoided, green book %, carbon credit pool" },
  { cadence: "Annually", owner: "CEO / Board", scope: "Full platform performance, market share, Phase gate" },
];

export default function KPIsMetricsPage() {
  return (
    <Page theme={theme}>
      <Kicker theme={theme}>Section 5 — Market entry &amp; opportunity</Kicker>
      <PageTitle>KPIs &amp; success metrics</PageTitle>
      <Lede>
        Five KPI domains track platform performance across financial returns, customer experience,
        operational excellence, ESG impact and risk quality. The EV business requires
        EV-specific metrics — ICE-era KPIs miss the ecosystem revenue, ESG value and data moat
        that differentiate this strategy.
      </Lede>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {kpiGroups.map((group) => {
          const Icon = group.icon;
          return (
            <div key={group.title} className="bg-white/[0.04] border border-white/10 rounded-2xl p-5">
              <div className="flex items-center gap-2.5 mb-4">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${group.bg}`}>
                  <Icon className={`w-4 h-4 ${group.color}`} />
                </div>
                <h3 className={`text-sm font-semibold ${group.color}`}>{group.title}</h3>
              </div>
              <div className="space-y-3">
                {group.kpis.map((kpi, i) => (
                  <div key={i} className="border-b border-white/5 last:border-0 pb-2.5 last:pb-0">
                    <p className="text-xs font-medium text-white">{kpi.name}</p>
                    <p className="text-[10px] text-gray-500 mt-0.5">{kpi.unit}</p>
                    <p className="text-[10px] text-gray-300 mt-1">{kpi.target}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <SectionLabel theme={theme}>KPI governance &amp; reporting cadence</SectionLabel>
      <div className="overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-white/10 bg-white/[0.02]">
              <th className="text-left px-4 py-3 text-gray-400 font-medium">Cadence</th>
              <th className="text-left px-4 py-3 text-gray-400 font-medium">Owner</th>
              <th className="text-left px-4 py-3 text-gray-400 font-medium">KPI scope</th>
            </tr>
          </thead>
          <tbody>
            {governanceItems.map((row, i) => (
              <tr key={row.cadence} className={i % 2 === 0 ? "bg-white/[0.02]" : ""}>
                <td className="px-4 py-3">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                    row.cadence === "Monthly" ? "bg-emerald-500/10 text-emerald-300" :
                    row.cadence === "Quarterly" ? "bg-amber-500/10 text-amber-300" :
                    "bg-violet-500/10 text-violet-300"
                  }`}>{row.cadence}</span>
                </td>
                <td className="px-4 py-3 font-medium text-white">{row.owner}</td>
                <td className="px-4 py-3 text-gray-400">{row.scope}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Page>
  );
}
