import { Page, Kicker, PageTitle, Lede, SectionLabel, themes } from "../primitives";
import { TrendingUp, Zap, Users, Leaf, Factory, BarChart3 } from "lucide-react";

const theme = themes.amber;

const metricGroups = [
  {
    icon: TrendingUp,
    title: "Financial returns",
    color: "text-amber-300",
    bg: "bg-amber-500/15",
    metrics: [
      { name: "EV finance book size", phase1: "R500M", phase2: "R2.5bn", phase3: "R8bn+" },
      { name: "EV book as % of total", phase1: "2–3%", phase2: "8–10%", phase3: "20%+" },
      { name: "Cross-sell revenue / EV client", phase1: "1.8 products", phase2: "2.5 products", phase3: "3.5 products" },
      { name: "Subscription revenue (ARR)", phase1: "Launch", phase2: "R20M", phase3: "R100M+" },
    ],
  },
  {
    icon: Zap,
    title: "Charging infrastructure",
    color: "text-orange-300",
    bg: "bg-orange-500/15",
    metrics: [
      { name: "Highway anchor sites live", phase1: "0 → option 5–10", phase2: "5 sites live", phase3: "30–50 sites" },
      { name: "Network uptime (off-grid)", phase1: "SLA defined", phase2: ">97%", phase3: ">99%" },
      { name: "DFI facility secured", phase1: "DBSA/IDC mandate", phase2: "R500M+ drawn", phase3: "Refinanced" },
      { name: "White-label partners", phase1: "0", phase2: "5–10 corporates", phase3: "50+ sites" },
    ],
  },
  {
    icon: Users,
    title: "Customer & retention",
    color: "text-violet-300",
    bg: "bg-violet-500/15",
    metrics: [
      { name: "EV customers acquired / month", phase1: "50", phase2: "250", phase3: "1,000+" },
      { name: "Net retention rate", phase1: "Baseline set", phase2: "+5pts vs baseline", phase3: "+15pts vs baseline" },
      { name: "Net Promoter Score (EV segment)", phase1: "Baseline set", phase2: ">55", phase3: ">65" },
      { name: "Repeat financing rate", phase1: "Measure only", phase2: "25%", phase3: "45%+" },
    ],
  },
  {
    icon: Factory,
    title: "Fleet electrification",
    color: "text-teal-300",
    bg: "bg-teal-500/15",
    metrics: [
      { name: "Fleet advisory clients", phase1: "3–5 pilots", phase2: "25+", phase3: "100+" },
      { name: "Commercial EVs financed", phase1: "50", phase2: "500+", phase3: "5,000+" },
      { name: "Depot charging sites financed", phase1: "2–3", phase2: "15+", phase3: "75+" },
      { name: "Carbon reports delivered", phase1: "Pilot clients", phase2: "All fleet clients", phase3: "External publish" },
    ],
  },
  {
    icon: Leaf,
    title: "ESG & sustainability",
    color: "text-emerald-300",
    bg: "bg-emerald-500/15",
    metrics: [
      { name: "CO₂ avoided (tonnes/year)", phase1: "Measure & report", phase2: "5,000 t", phase3: "25,000+ t" },
      { name: "Green asset book %", phase1: "2–3%", phase2: "8%", phase3: "20%" },
      { name: "Carbon credits generated", phase1: "Track only", phase2: "Pool building", phase3: "Monetise" },
      { name: "Renewable charging %", phase1: "Off-grid mandate", phase2: "50%+", phase3: "70%+" },
    ],
  },
  {
    icon: BarChart3,
    title: "Digital & data",
    color: "text-sky-300",
    bg: "bg-sky-500/15",
    metrics: [
      { name: "Digital engagement (EV clients)", phase1: "40%", phase2: "60%", phase3: "75%+" },
      { name: "EV loan approval time", phase1: "<8 hrs", phase2: "<4 hrs", phase3: "<1 hr (AI)" },
      { name: "RV model accuracy (±variance)", phase1: "±15%", phase2: "±8%", phase3: "±5%" },
      { name: "NBA triggers active", phase1: "5 triggers", phase2: "20 triggers", phase3: "50+ triggers" },
    ],
  },
];

const headlines = [
  { value: "R8bn+", label: "EV book target by Phase 3", color: "text-amber-300" },
  { value: "20%", label: "EV book share of total portfolio", color: "text-violet-300" },
  { value: "25,000t", label: "CO₂ avoided annually by Phase 3", color: "text-emerald-300" },
  { value: ">65", label: "Target NPS — EV customer segment", color: "text-sky-300" },
];

export default function SuccessMetricsPage() {
  return (
    <Page theme={theme}>
      <Kicker theme={theme}>Section 5 — Market entry &amp; opportunity</Kicker>
      <PageTitle>Strategy success metrics</PageTitle>
      <Lede>
        26 metrics across 6 dimensions track the success of this EV strategy from Phase 1
        foundations to Phase 3 platform leadership. Each metric has a target at each phase gate —
        reviewed monthly at product level and quarterly at Exco. These are the numbers that
        determine whether WesBank has truly become South Africa's central EV transition enabler.
      </Lede>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        {headlines.map((h) => (
          <div key={h.label} className="bg-white/[0.05] border border-white/10 rounded-2xl p-5 text-center">
            <div className={`text-3xl font-bold tracking-tight ${h.color}`}>{h.value}</div>
            <div className="text-[11px] text-gray-400 mt-1.5">{h.label}</div>
          </div>
        ))}
      </div>

      <SectionLabel theme={theme}>Metrics by dimension — Phase 1 · Phase 2 · Phase 3</SectionLabel>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {metricGroups.map((group) => {
          const Icon = group.icon;
          return (
            <div key={group.title} className="bg-white/[0.04] border border-white/10 rounded-2xl p-5">
              <div className="flex items-center gap-2.5 mb-4">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${group.bg}`}>
                  <Icon className={`w-4 h-4 ${group.color}`} />
                </div>
                <h3 className={`text-sm font-semibold ${group.color}`}>{group.title}</h3>
              </div>

              <div className="grid grid-cols-4 gap-1 mb-2">
                <div className="text-[9px] text-gray-600 uppercase col-span-1">Metric</div>
                <div className="text-[9px] text-gray-600 uppercase text-right">P1</div>
                <div className="text-[9px] text-gray-600 uppercase text-right">P2</div>
                <div className="text-[9px] text-gray-600 uppercase text-right">P3</div>
              </div>

              <div className="space-y-2.5">
                {group.metrics.map((m, i) => (
                  <div key={i} className="grid grid-cols-4 gap-1 border-b border-white/5 last:border-0 pb-2 last:pb-0">
                    <p className="text-[10px] text-gray-300 col-span-1 leading-tight">{m.name}</p>
                    <p className="text-[10px] text-gray-500 text-right">{m.phase1}</p>
                    <p className="text-[10px] text-gray-400 text-right">{m.phase2}</p>
                    <p className={`text-[10px] font-medium text-right ${group.color}`}>{m.phase3}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 grid md:grid-cols-3 gap-4">
        {[
          { label: "Phase 1 gate (0–12 months)", desc: "Market credibility established — EV product launched, OEM deals signed, 5 highway sites under DFI mandate, fleet advisory pilots live.", color: "text-emerald-300", bg: "bg-emerald-500/10", border: "border-emerald-400/20" },
          { label: "Phase 2 gate (12–24 months)", desc: "Ecosystem monetisation — charging sites live, subscription launched, CVM retention engine active, fleet platform deployed.", color: "text-amber-300", bg: "bg-amber-500/10", border: "border-amber-400/20" },
          { label: "Phase 3 gate (24–48 months)", desc: "Platform leadership — AI-driven underwriting, carbon credit monetisation, R8bn+ EV book, WesBank recognised as SA's #1 EV mobility platform.", color: "text-violet-300", bg: "bg-violet-500/10", border: "border-violet-400/20" },
        ].map((gate) => (
          <div key={gate.label} className={`${gate.bg} border ${gate.border} rounded-xl p-4`}>
            <p className={`text-xs font-semibold ${gate.color} mb-1.5`}>{gate.label}</p>
            <p className="text-xs text-gray-300">{gate.desc}</p>
          </div>
        ))}
      </div>
    </Page>
  );
}
