import { Page, Kicker, PageTitle, Lede, SectionLabel, themes } from "../primitives";
import { Globe } from "lucide-react";

const theme = themes.teal;

const markets = [
  {
    country: "Kenya",
    flag: "🇰🇪",
    players: [
      {
        name: "Ampersand",
        model: "Battery-swap B2B",
        raised: "$18M+",
        investors: "FMO, ElectriFi",
        detail: "50+ battery swap stations for boda-boda motorcycle taxis. B2B subscription model — fleet operators pay per swap. Fastest EV adoption in Africa per $ deployed.",
        highlight: true,
      },
      {
        name: "BasiGo",
        model: "Electric bus + depot charging",
        raised: "$7M Series A",
        investors: "Novastar, Mobility 54",
        detail: "Electric bus operator serving e-matatu fleets. Depot charging model. Addresses the mass-transit electrification gap. Public transport as EV gateway.",
        highlight: false,
      },
      {
        name: "Roam Electric",
        model: "EV motorcycle OEM",
        raised: "$24M Series A (2023)",
        investors: "Novastar, ZEN, others",
        detail: "Designs and manufactures electric motorcycles locally. Vertically integrated — hardware + AfterSales. Partnership with Boda operators.",
        highlight: false,
      },
    ],
  },
  {
    country: "Nigeria",
    flag: "🇳🇬",
    players: [
      {
        name: "SPIRO / Qoray",
        model: "Battery-swap B2B",
        raised: "$30M (2023)",
        investors: "Mobility 54, Yamaha",
        detail: "World's largest e-motorcycle operator in Africa with 12,000+ electric motorcycles deployed. <3-minute battery swap. Operational in Nigeria, Togo, Benin, Rwanda. Proven at scale.",
        highlight: true,
      },
    ],
  },
  {
    country: "Egypt",
    flag: "🇪🇬",
    players: [
      {
        name: "Infinity EV",
        model: "DC fast charging network",
        raised: "Sovereign wealth-backed",
        investors: "Egyptian SWF",
        detail: "50 charging stations across Cairo and Alexandria. Government-backed rollout. Partnered with EVgo (US). Demonstrates state-driven fast-track model.",
        highlight: false,
      },
    ],
  },
  {
    country: "Morocco",
    flag: "🇲🇦",
    players: [
      {
        name: "IRESEN & TotalEnergies Maroc",
        model: "Pilot highway charging",
        raised: "Government & TotalEnergies",
        investors: "Government, TotalEnergies",
        detail: "Motorway pilot programmes on A1/A3 highways. Renault's Tangier manufacturing hub provides unique EV supply chain advantage — Morocco positioned for EV export to Europe.",
        highlight: false,
      },
    ],
  },
];

export default function AfricanLandscapePage() {
  return (
    <Page theme={theme}>
      <Kicker theme={theme}>Section 3 — Competitive benchmarks</Kicker>
      <PageTitle>African EV landscape</PageTitle>
      <Lede>
        The dominant Sub-Saharan Africa EV model is B2B battery-swap for 2/3-wheel vehicles —
        not 4-wheel consumer charging. South Africa is the only African market where 4-wheel
        consumer EV charging is commercially viable today. That uniqueness is both an opportunity
        and a signal to move quickly before others replicate the SA model.
      </Lede>

      <div className="mb-8 bg-teal-500/10 border border-teal-400/20 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-2">
          <Globe className="w-4 h-4 text-teal-300" />
          <span className="text-xs font-semibold text-teal-300">African EV market insight</span>
        </div>
        <p className="text-xs text-gray-300">
          Across Sub-Saharan Africa, EV adoption is occurring fastest in <strong>2/3-wheel motorcycles</strong> via
          battery-swap B2B fleet models (Ampersand, SPIRO). Consumer 4-wheel charging is viable only in SA.
          African lessons: B2B fleet subscription beats consumer direct; battery-swap beats slow charging for
          high-utilisation fleets; DFI funding (FMO, ElectriFi) is the capital stack enabler.
        </p>
      </div>

      <div className="space-y-6">
        {markets.map((market) => (
          <div key={market.country}>
            <SectionLabel theme={theme}>{market.flag} {market.country}</SectionLabel>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {market.players.map((p) => (
                <div
                  key={p.name}
                  className={`bg-white/[0.04] border rounded-xl p-5 ${
                    p.highlight ? "border-teal-400/30" : "border-white/10"
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-sm font-semibold">{p.name}</h3>
                    {p.highlight && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-teal-500/10 text-teal-300 border border-teal-400/20 shrink-0 ml-2">
                        Key player
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-gray-400 border border-white/10">{p.model}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-gray-400 border border-white/10">{p.raised}</span>
                  </div>
                  <p className="text-xs text-gray-400">{p.detail}</p>
                  <p className="text-[10px] text-gray-600 mt-2">Backed by: {p.investors}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid md:grid-cols-3 gap-4">
        {[
          { title: "B2B fleet first", body: "Every successful African EV operator started with fleet/B2B, not consumer retail. Fleet has predictable utilisation, clear ROI and creditworthy counterparties." },
          { title: "DFI capital is the enabler", body: "FMO, ElectriFi, IFC and DBSA are active EV funders across Africa. DFI financing cuts payback from 6+ years to 3.5 years and de-risks first-movers." },
          { title: "SA uniqueness", body: "SA is the only African market with commercially viable 4-wheel consumer EV charging today. This window closes as other markets develop — SA must move now." },
        ].map((card) => (
          <div key={card.title} className="bg-white/[0.04] border border-white/10 rounded-xl p-5">
            <h4 className="text-xs font-semibold text-teal-300 mb-2">{card.title}</h4>
            <p className="text-xs text-gray-400">{card.body}</p>
          </div>
        ))}
      </div>
    </Page>
  );
}
