import { Page, Kicker, PageTitle, Lede, MetricCard, SectionLabel, themes, type Metric } from "../primitives";
import { TrendingUp, AlertCircle, Landmark } from "lucide-react";

const theme = themes.orange;

const metrics: Metric[] = [
  { metric: "~4,000", detail: "BEVs and PHEVs on SA roads as of 2025", source: "NAAMSA / EVSA", year: "2025", tone: "company" },
  { metric: "389", detail: "Record EV registrations in a single month — March 2026", source: "NAAMSA", year: "2026", tone: "validated" },
  { metric: "R500bn", detail: "Estimated investment unlocked by 150% manufacturing tax incentive from March 2026", source: "National Treasury / DTIC", year: "2026", tone: "company" },
  { metric: "30,000+", detail: "EVs projected on SA roads by end-2030", source: "NAAMSA projections", year: "2026", tone: "company" },
  { metric: "25%", detail: "Current import duty on EVs — largest single consumer affordability headwind", source: "SARS tariff schedule", year: "2026", tone: "validated" },
  { metric: "10,000–15,000", detail: "EVs projected on SA roads by end-2027 — the near-term planning horizon", source: "NAAMSA", year: "2026", tone: "company" },
];

const projections = [
  { year: "2024", evs: "~2,000", points: "~100", revenue: "~R8M", cpos: "3–4" },
  { year: "2025", evs: "~4,000", points: "~175", revenue: "~R18M", cpos: "5–6" },
  { year: "2027E", evs: "~15,000", points: "~600", revenue: "~R120M", cpos: "10–15" },
  { year: "2030E", evs: "~50,000+", points: "~3,000+", revenue: "~R800M", cpos: "25+" },
];

const policies = [
  { icon: Landmark, label: "150% manufacturing tax incentive", detail: "From March 2026 for EV and hydrogen vehicle manufacturers — expected to unlock ~R500bn in industry investment" },
  { icon: TrendingUp, label: "JET — Just Energy Transition", detail: "Government programme to develop EV market and infrastructure including skills development and EVs for public transport" },
  { icon: Landmark, label: "NERSA regulatory framework", detail: "EV charging regulatory framework under development — critical for tariff certainty and grid connection rules" },
  { icon: TrendingUp, label: "Section 12B accelerated depreciation", detail: "Enhanced investment allowances in 2025/26 Budget for green energy assets including charging infrastructure" },
  { icon: TrendingUp, label: "DTIC APDP Phase 2 EV incentives", detail: "Automotive Production and Development Programme expanding to include EV production incentives" },
  { icon: Landmark, label: "DBSA & IDC financing available", detail: "R100M+ DFI precedent (CHARGE deal, May 2026) proves DFI appetite for EV charging infrastructure" },
];

const challenges = [
  "Range anxiety driven by sparse charging network — fewer than 200 public points nationally",
  "Load shedding makes grid-only EV charging commercially unviable; 8+ hours battery backup required",
  "High upfront vehicle costs compounded by 25% import duty on EVs",
  "Consumer awareness gap — EVs remain ~0.5% of new car sales in SA",
  "Battery residual value uncertainty creates financing risk without proprietary analytics",
  "Limited local EV resale market makes second-hand valuations speculative",
  "Grid connection costs R500K–R2M with 6–18 month lead times",
];

export default function MarketOverviewPage() {
  return (
    <Page theme={theme}>
      <Kicker theme={theme}>Section 2 — The SA EV market</Kicker>
      <PageTitle>SA EV market overview</PageTitle>
      <Lede>
        South Africa has fewer than 4,000 EVs on the road but a R500bn investment mandate
        incoming. The market is nascent, policy-backed and infrastructure-constrained — the classic
        pre-inflection profile where early movers build durable advantages.
      </Lede>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
        {metrics.map((m) => (
          <MetricCard key={m.metric} m={m} theme={theme} />
        ))}
      </div>

      <SectionLabel theme={theme}>Market growth trajectory</SectionLabel>
      <div className="overflow-x-auto rounded-xl border border-white/10 mb-10">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left px-4 py-3 text-gray-400 font-medium">Year</th>
              <th className="text-right px-4 py-3 text-gray-400 font-medium">EVs on road</th>
              <th className="text-right px-4 py-3 text-gray-400 font-medium">Public charge points</th>
              <th className="text-right px-4 py-3 text-gray-400 font-medium">Annual CPO revenue</th>
              <th className="text-right px-4 py-3 text-gray-400 font-medium">Active CPOs</th>
            </tr>
          </thead>
          <tbody>
            {projections.map((p, i) => (
              <tr key={p.year} className={i % 2 === 0 ? "bg-white/[0.02]" : ""}>
                <td className={`px-4 py-3 font-semibold ${i >= 2 ? "text-orange-300" : "text-white"}`}>{p.year}</td>
                <td className="px-4 py-3 text-right text-gray-300">{p.evs}</td>
                <td className="px-4 py-3 text-right text-gray-300">{p.points}</td>
                <td className="px-4 py-3 text-right text-gray-300">{p.revenue}</td>
                <td className="px-4 py-3 text-right text-gray-300">{p.cpos}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div>
          <SectionLabel theme={theme}>Government policy tailwinds</SectionLabel>
          <div className="space-y-3">
            {policies.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.label} className="flex gap-3 bg-white/[0.03] border border-white/8 rounded-xl p-4">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${theme.icon}`}>
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">{p.label}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{p.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div>
          <SectionLabel theme={theme}>Consumer &amp; structural challenges</SectionLabel>
          <div className="bg-white/[0.04] border border-white/10 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <AlertCircle className={`w-4 h-4 ${theme.kicker}`} />
              <span className="text-xs font-semibold">Key headwinds to address</span>
            </div>
            <ul className="space-y-3">
              {challenges.map((c, i) => (
                <li key={i} className="flex gap-2 text-xs text-gray-400">
                  <span className="text-orange-500 mt-0.5 shrink-0">▸</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Page>
  );
}
