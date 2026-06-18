import { Page, Kicker, PageTitle, Lede, SectionLabel, themes } from "../primitives";
import { AlertTriangle, CheckCircle } from "lucide-react";

const theme = themes.amber;

const recommendations = [
  { n: 1, priority: "Critical", title: "Secure DFI financing first", detail: "Engage DBSA and IDC before any infrastructure deployment. CHARGE's R100M DBSA deal is the proof-of-concept. DFI financing cuts payback from 6 years to 3.5 years and is the economic foundation of the model.", color: "text-red-300" },
  { n: 2, priority: "Critical", title: "Anchor on highway corridors", detail: "Focus initial 5–10 sites on N1, N2, N4 and N3 corridors with anchor sites every 150–200km. Highway charging is the most visible, highest-utilisation and most defensible first-mover position.", color: "text-red-300" },
  { n: 3, priority: "Critical", title: "Off-grid solar is non-negotiable", detail: "Grid-only charging is commercially unviable given load shedding. Every site must have minimum 200kWp solar + 400kWh battery = 8–12 hours backup. This is the single biggest moat vs BP Pulse (grid-dependent).", color: "text-red-300" },
  { n: 4, priority: "High", title: "Choose ABB or Siemens hardware", detail: "Both available via Rubicon (ABB) and Siemens SA. Terra 53/124/360 or Sicharge DC/UC. Adopt OCPP 1.6/2.0 and CCS2+Type 2 dual-standard on all DC fast chargers.", color: "text-orange-300" },
  { n: 5, priority: "High", title: "White-label for corporate and retail in parallel", detail: "Target SaaS/white-label charging-as-a-service to corporate campuses, malls and hotel chains alongside highway CPO build-out. Builds utilisation base and cross-sell pipeline.", color: "text-orange-300" },
  { n: 6, priority: "High", title: "Engage NERSA early", detail: "NERSA EV charging regulatory framework is under development. Early engagement influences tariff certainty, net metering rules and grid connection standards — all of which affect site economics.", color: "text-orange-300" },
  { n: 7, priority: "Medium", title: "Launch eBucks EV product and calculator", detail: "Convert eBucks fuel benefit to EV upfront deposit — reduces DIC, improves ROC. Launch EV savings calculator as consumer acquisition tool. Carbon credit and GTSY funding benefits activate immediately.", color: "text-amber-300" },
  { n: 8, priority: "Monitor", title: "Watch BP Pulse SA activation closely", detail: "BP's 600 SA forecourts are the single biggest competitive risk. Monitor quarterly for any BP SA investment announcement. Highway site acquisition must accelerate if BP moves.", color: "text-sky-300" },
];

const roadmap = [
  {
    phase: "Phase 1",
    period: "0–12 months",
    color: "text-emerald-300",
    bg: "bg-emerald-500/15",
    border: "border-emerald-400/30",
    actions: [
      "Secure DBSA/IDC DFI financing facility",
      "Launch EV-specific finance products with eBucks benefit",
      "Announce OEM EV financing partnerships (BMW, Volvo, BYD)",
      "Launch EV savings calculator — digital acquisition tool",
      "Pilot fleet electrification advisory with 3–5 enterprise clients",
      "Identify and option 5–10 highway corridor sites",
    ],
  },
  {
    phase: "Phase 2",
    period: "12–24 months",
    color: "text-amber-300",
    bg: "bg-amber-500/15",
    border: "border-amber-400/30",
    actions: [
      "Deploy 5 anchor highway sites (off-grid, DFI-financed)",
      "Launch home charging finance bundle",
      "Roll out white-label corporate charging-as-a-service",
      "Launch vehicle subscription/flexible ownership model",
      "Fleet telematics and carbon reporting platform live",
      "CVM retention engine v1 — EV-specific triggers and nudges",
    ],
  },
  {
    phase: "Phase 3",
    period: "24–48 months",
    color: "text-violet-300",
    bg: "bg-violet-500/15",
    border: "border-violet-400/30",
    actions: [
      "Scale to 30–50 charging sites nationwide",
      "AI-driven EV underwriting using battery health analytics",
      "Energy marketplace: solar + battery + EV charging as integrated product",
      "Carbon credit monetisation at scale",
      "Full 'Always Upgrade' retention programme with dealer ecosystem",
      "Position WesBank as SA's central EV transition enabler",
    ],
  },
];

const risks = [
  { risk: "BP Pulse SA activation", impact: "High", timing: "12–24 months", mitigation: "Secure highway sites before BP commits SA resources" },
  { risk: "EV import duty cut (25% → 5–10%)", impact: "Positive catalyst", timing: "Budget 2026/27", mitigation: "Accelerates market growth — increase EV book target" },
  { risk: "Eskom stabilisation", impact: "Medium", timing: "Ongoing", mitigation: "Weakens off-grid moat — strengthen software/ecosystem moat" },
  { risk: "Rand weakness", impact: "Medium", timing: "Ongoing", mitigation: "10% ZAR depreciation = +R500K–R800K site capex — hedge via DFI ZAR facility" },
  { risk: "Solid-state battery disruption", impact: "Low (2028–30)", timing: "2028–2030", mitigation: "Flexible lease/subscription products hedge residual value exposure" },
];

export default function RecommendationsPage() {
  return (
    <Page theme={theme}>
      <Kicker theme={theme}>Section 5 — Market entry &amp; opportunity</Kicker>
      <PageTitle>Strategic recommendations &amp; roadmap</PageTitle>
      <Lede>
        Eight prioritised recommendations across a 48-month phased roadmap. The critical path
        runs through DFI financing, highway site acquisition and off-grid solar deployment —
        all before BP Pulse activates its SA forecourt estate.
      </Lede>

      <div className="grid md:grid-cols-2 gap-3 mb-8">
        {recommendations.map((r) => (
          <div key={r.n} className="flex gap-3 bg-white/[0.04] border border-white/10 rounded-xl p-4">
            <div className="flex flex-col items-center gap-1 shrink-0">
              <CheckCircle className={`w-4 h-4 ${r.color}`} />
              <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium ${
                r.priority === "Critical" ? "bg-red-500/10 text-red-300" :
                r.priority === "High" ? "bg-orange-500/10 text-orange-300" :
                r.priority === "Medium" ? "bg-amber-500/10 text-amber-300" :
                "bg-sky-500/10 text-sky-300"
              }`}>{r.priority}</span>
            </div>
            <div>
              <p className="text-xs font-semibold text-white">{r.n}. {r.title}</p>
              <p className="text-xs text-gray-400 mt-1">{r.detail}</p>
            </div>
          </div>
        ))}
      </div>

      <SectionLabel theme={theme}>48-month phased roadmap</SectionLabel>
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        {roadmap.map((p) => (
          <div key={p.phase} className={`bg-white/[0.04] border rounded-xl p-5 ${p.border}`}>
            <div className="flex items-center gap-2 mb-1">
              <span className={`text-xs font-bold ${p.color}`}>{p.phase}</span>
              <span className="text-[10px] text-gray-500">{p.period}</span>
            </div>
            <ul className="space-y-2 mt-3">
              {p.actions.map((a, i) => (
                <li key={i} className="flex gap-2 text-xs text-gray-400">
                  <span className={`${p.color} mt-0.5 shrink-0`}>▸</span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <SectionLabel theme={theme}>Key risks to monitor</SectionLabel>
      <div className="overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-white/10 bg-white/[0.02]">
              <th className="text-left px-4 py-3 text-gray-400 font-medium">Risk</th>
              <th className="text-center px-4 py-3 text-gray-400 font-medium">Impact</th>
              <th className="text-left px-4 py-3 text-gray-400 font-medium">Timing</th>
              <th className="text-left px-4 py-3 text-gray-400 font-medium">Mitigation</th>
            </tr>
          </thead>
          <tbody>
            {risks.map((r, i) => (
              <tr key={r.risk} className={i % 2 === 0 ? "bg-white/[0.02]" : ""}>
                <td className="px-4 py-3 font-medium text-white">{r.risk}</td>
                <td className="px-4 py-3 text-center">
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    r.impact === "High" ? "bg-red-500/10 text-red-300" :
                    r.impact === "Positive catalyst" ? "bg-emerald-500/10 text-emerald-300" :
                    "bg-amber-500/10 text-amber-300"
                  }`}>{r.impact}</span>
                </td>
                <td className="px-4 py-3 text-gray-400">{r.timing}</td>
                <td className="px-4 py-3 text-gray-400">{r.mitigation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 bg-amber-500/10 border border-amber-400/20 rounded-xl p-5">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-amber-300">The mandate: own the complete EV transition experience</p>
            <p className="text-xs text-gray-300 mt-2">Avoid competing on interest rates alone. The winning strategy combines EV-specialised financing + energy ecosystem integration + data-driven fleet intelligence + flexible mobility models + digital-first customer experience. WesBank's balance sheet, dealer network and FRG ecosystem make it the natural owner of South Africa's EV transition journey.</p>
          </div>
        </div>
      </div>
    </Page>
  );
}
