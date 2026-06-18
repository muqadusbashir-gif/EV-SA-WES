import { Page, Kicker, PageTitle, Lede, SectionLabel, themes } from "../primitives";
import { Brain, Smartphone, BarChart3, Link2, Database, Cpu } from "lucide-react";

const theme = themes.violet;

const platforms = [
  {
    icon: Brain,
    title: "EV Intelligence Platform",
    tagline: "Proprietary risk & valuation engine",
    color: "text-violet-300",
    bg: "bg-violet-500/15",
    capabilities: [
      "Battery degradation analytics & health scoring",
      "EV residual value prediction engine",
      "EV-specific credit scoring model",
      "Total Cost of Ownership (TCO) calculator",
      "Portfolio performance monitoring & alerts",
    ],
    tech: ["AI/ML analytics", "OEM telematics data feeds", "NAAMSA resale data integration"],
    moat: "Proprietary battery + RV model = strategic moat that competitors cannot replicate without the same data depth",
  },
  {
    icon: Smartphone,
    title: "Customer Digital Platform",
    tagline: "Digital-first EV ownership experience",
    color: "text-sky-300",
    bg: "bg-sky-500/15",
    capabilities: [
      "EV affordability simulator with eBucks benefit calculator",
      "Charging locator — live availability, costs, routing",
      "Energy & carbon savings dashboard",
      "CO₂ emissions tracking per vehicle",
      "Personalised upgrade and refinance nudges (NBA)",
    ],
    tech: ["Mobile app (iOS/Android)", "Dealer portal integration", "Fleet management dashboard"],
    moat: "The digital touchpoint that keeps WesBank relevant daily — not just at origination and settlement",
  },
  {
    icon: BarChart3,
    title: "Fleet Optimization Engine",
    tagline: "B2B intelligence platform for fleet operators",
    color: "text-amber-300",
    bg: "bg-amber-500/15",
    capabilities: [
      "Route optimisation for EV range management",
      "Smart charging scheduling to minimise peak tariffs",
      "Depot energy management & V2G opportunity tracking",
      "Vehicle utilisation analytics across fleet",
      "Carbon credit accrual tracking per vehicle",
    ],
    tech: ["Fleet telematics API integrations", "OCPP 2.0 charging protocol", "Energy management system connectors"],
    moat: "Fleet operators who embed WesBank's platform into operations become structurally sticky — switching cost is very high",
  },
  {
    icon: Link2,
    title: "Integrated Partner API Layer",
    tagline: "Open ecosystem orchestration",
    color: "text-teal-300",
    bg: "bg-teal-500/15",
    capabilities: [
      "OEM data & inventory feed integration",
      "Charging provider network connectivity (GridCars, CHARGE)",
      "Insurer product APIs (battery, vehicle, charging)",
      "Solar installer & energy provider integrations",
      "Fleet telematics provider connectors",
    ],
    tech: ["API-first microservices architecture", "OAuth 2.0 / OpenID Connect", "Webhook event streaming"],
    moat: "Every partner API integration deepens the ecosystem and raises the barrier to a competitor replicating WesBank's breadth",
  },
];

const dataAssets = [
  { asset: "Battery health scores", source: "OEM telematics + charging session data", value: "Proprietary residual value advantage" },
  { asset: "EV driving & charging behaviour", source: "Mobile app + charger OCPP data", value: "Fraud detection + credit risk input" },
  { asset: "Route & fleet utilisation data", source: "Fleet telematics integrations", value: "Fleet advisory + upsell intelligence" },
  { asset: "EV resale market prices", source: "AutoTrader, dealer auctions, NAAMSA", value: "Residual value model accuracy" },
  { asset: "Carbon credit accrual", source: "Fleet energy data", value: "Monetisable ESG asset pool" },
];

export default function TechArchitecturePage() {
  return (
    <Page theme={theme}>
      <Kicker theme={theme}>Section 4 — WesBank EV strategy</Kicker>
      <PageTitle>Technology solution architecture</PageTitle>
      <Lede>
        Four interlocking technology platforms underpin the EV ecosystem strategy. The EV
        Intelligence Platform is the strategic moat — proprietary battery analytics and residual
        value models that competitors cannot replicate without the same depth of data. Each
        platform has a distinct role but shares a common API integration layer.
      </Lede>

      <div className="grid md:grid-cols-2 gap-4 mb-8">
        {platforms.map((p) => {
          const Icon = p.icon;
          return (
            <div key={p.title} className="bg-white/[0.04] border border-white/10 rounded-2xl p-5">
              <div className="flex items-start gap-3 mb-4">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${p.bg}`}>
                  <Icon className={`w-4 h-4 ${p.color}`} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">{p.title}</h3>
                  <p className={`text-[10px] ${p.color}`}>{p.tagline}</p>
                </div>
              </div>
              <ul className="space-y-1.5 mb-4">
                {p.capabilities.map((c, i) => (
                  <li key={i} className="flex gap-2 text-xs text-gray-400">
                    <span className={`${p.color} shrink-0 mt-0.5`}>▸</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {p.tech.map((t) => (
                  <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-gray-400">{t}</span>
                ))}
              </div>
              <div className="border-t border-white/5 pt-3">
                <p className="text-[10px] text-gray-300"><span className={`font-semibold ${p.color}`}>Moat: </span>{p.moat}</p>
              </div>
            </div>
          );
        })}
      </div>

      <SectionLabel theme={theme}>Strategic data assets</SectionLabel>
      <div className="overflow-x-auto rounded-xl border border-white/10 mb-6">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-white/10 bg-white/[0.02]">
              <th className="text-left px-4 py-3 text-gray-400 font-medium">Data asset</th>
              <th className="text-left px-4 py-3 text-gray-400 font-medium">Source</th>
              <th className="text-left px-4 py-3 text-gray-400 font-medium">Strategic value</th>
            </tr>
          </thead>
          <tbody>
            {dataAssets.map((d, i) => (
              <tr key={d.asset} className={i % 2 === 0 ? "bg-white/[0.02]" : ""}>
                <td className="px-4 py-3 font-medium text-white">{d.asset}</td>
                <td className="px-4 py-3 text-gray-400">{d.source}</td>
                <td className="px-4 py-3 text-violet-300">{d.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {[
          { icon: Database, title: "EV Centre of Excellence", body: "New internal capability responsible for product innovation, market intelligence, EV analytics and ecosystem partnerships." },
          { icon: Link2, title: "Strategic Partnerships Office", body: "Manages OEM relationships, charging network alliances, energy provider partnerships and DFI engagement." },
          { icon: Cpu, title: "Data Science Capability", body: "Focused on residual value modelling, battery health analytics and AI-driven EV underwriting engines." },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="bg-white/[0.04] border border-white/10 rounded-xl p-5">
              <div className="w-8 h-8 rounded-lg bg-violet-500/15 flex items-center justify-center mb-3">
                <Icon className="w-4 h-4 text-violet-300" />
              </div>
              <h4 className="text-xs font-semibold text-white mb-2">{item.title}</h4>
              <p className="text-xs text-gray-400">{item.body}</p>
            </div>
          );
        })}
      </div>
    </Page>
  );
}
