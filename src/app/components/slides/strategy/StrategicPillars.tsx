import { Page, Kicker, PageTitle, Lede, SectionLabel, themes } from "../primitives";
import { Zap, Globe, Factory, Smartphone, Database } from "lucide-react";

const theme = themes.violet;

const pillars = [
  {
    n: 1,
    icon: Zap,
    title: "EV Financing Leadership",
    color: "text-violet-300",
    bg: "bg-violet-500/15",
    products: [
      "EV-specific loan products with preferential interest rates",
      "Green lending incentives aligned to environmental impact",
      "Residual value guarantees on battery and vehicle",
      "Battery assurance product for peace-of-mind ownership",
      "Flexible leasing and balloon payment structures",
      "DIC reduction through eBucks upfront benefit deposit",
    ],
  },
  {
    n: 2,
    icon: Globe,
    title: "Mobility Ecosystem Expansion",
    color: "text-teal-300",
    bg: "bg-teal-500/15",
    products: [
      "Home charging installation finance bundle",
      "Solar panel and home battery storage financing",
      "Public charging network partnerships (CHARGE, GridCars)",
      "EV-specific insurance products with telematics",
      "Vehicle subscription and flexible ownership models",
      "eBucks fuel benefit converted to EV charging credits",
    ],
  },
  {
    n: 3,
    icon: Factory,
    title: "Fleet Electrification Enablement",
    color: "text-amber-300",
    bg: "bg-amber-500/15",
    products: [
      "Fleet transition consulting and TCO analysis",
      "Charging depot infrastructure financing",
      "Route optimisation and range planning tools",
      "Carbon reporting and ESG compliance dashboards",
      "Fleet energy optimisation (smart charging, off-peak)",
      "Telematics integration for battery health monitoring",
    ],
  },
  {
    n: 4,
    icon: Smartphone,
    title: "Digital Mobility Platform",
    color: "text-sky-300",
    bg: "bg-sky-500/15",
    products: [
      "EV affordability simulator and eBucks calculator",
      "Charging locator integrated into mobile app",
      "Fully digital EV loan onboarding journey",
      "AI-driven underwriting with battery health data inputs",
      "Dealer EV finance portal for in-dealership origination",
      "Fleet management dashboard with real-time analytics",
    ],
  },
  {
    n: 5,
    icon: Database,
    title: "Data & Risk Intelligence",
    color: "text-emerald-300",
    bg: "bg-emerald-500/15",
    products: [
      "Proprietary battery degradation and residual value models",
      "EV-specific credit scoring incorporating vehicle data",
      "Fleet telematics integration for real-time risk monitoring",
      "Predictive maintenance analytics to protect asset quality",
      "Carbon credit tracking and monetisation engine",
      "Real-time EV book performance analytics",
    ],
  },
];

const vision = {
  headline: "South Africa's leading EV mobility financing and ecosystem platform by 2030",
  description: "WesBank evolves from traditional vehicle financier to integrated EV enablement platform — owning the complete EV ownership and mobility experience from loan origination to charging infrastructure, fleet advisory and lifecycle retention.",
};

export default function StrategicPillarsPage() {
  return (
    <Page theme={theme}>
      <Kicker theme={theme}>Section 4 — WesBank EV strategy</Kicker>
      <PageTitle>Five strategic pillars</PageTitle>
      <Lede>
        The winning strategy is not to compete on interest rates — it is to own the full EV
        transition journey. Five interlocking pillars build an ecosystem that no pure finance
        provider or pure CPO operator can replicate.
      </Lede>

      <div className="bg-violet-500/10 border border-violet-400/20 rounded-2xl p-6 mb-8">
        <p className="text-[11px] tracking-widest uppercase text-violet-300 font-semibold mb-2">Strategic vision</p>
        <h3 className="text-xl font-bold">{vision.headline}</h3>
        <p className="text-sm text-gray-400 mt-2">{vision.description}</p>
      </div>

      <SectionLabel theme={theme}>The five pillars</SectionLabel>
      <div className="space-y-4">
        {pillars.map((p) => {
          const Icon = p.icon;
          return (
            <div key={p.n} className="bg-white/[0.04] border border-white/10 rounded-xl p-5">
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${p.bg}`}>
                  <Icon className={`w-5 h-5 ${p.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`text-[10px] font-bold ${p.color}`}>PILLAR {p.n}</span>
                    <h3 className="text-sm font-semibold">{p.title}</h3>
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-1.5">
                    {p.products.map((prod, i) => (
                      <div key={i} className="flex gap-2 text-xs text-gray-400">
                        <span className={`${p.color} mt-0.5 shrink-0`}>▸</span>
                        <span>{prod}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Page>
  );
}
