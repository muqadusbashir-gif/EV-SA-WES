import { Page, Kicker, PageTitle, Lede, SectionLabel, themes } from "../primitives";
import { Zap, AlertTriangle, TrendingUp, MapPin } from "lucide-react";

const theme = themes.orange;

const chargerTypes = [
  {
    name: "AC Level 1–2",
    power: "7–22 kW",
    time: "3–8 hrs",
    cost: "R25K–R60K",
    useCase: "Offices, homes, hotels, destination",
    color: "text-green-300",
  },
  {
    name: "DC Fast",
    power: "50 kW",
    time: "30–60 min",
    cost: "R250K–R450K",
    useCase: "Retail parks, fuel stops, urban hubs",
    color: "text-amber-300",
  },
  {
    name: "DC Rapid",
    power: "100–150 kW",
    time: "15–30 min",
    cost: "R500K–R900K",
    useCase: "Highway corridors, fleet depots",
    color: "text-orange-300",
  },
  {
    name: "Ultra-Rapid",
    power: ">150 kW",
    time: "<15 min",
    cost: "R1M–R2.5M",
    useCase: "Premium highway, enterprise fleet hubs",
    color: "text-red-300",
  },
];

const siteEconomics = [
  { label: "2× DC 100kW chargers (hardware)", value: "R1.2M–R1.8M" },
  { label: "Solar 200kWp + battery 400kWh", value: "R3.5M–R6.0M" },
  { label: "Civil works & grid connection", value: "R800K–R1.5M" },
  { label: "Total off-grid site capex", value: "R5.5M–R9.3M", bold: true },
  { label: "Revenue at 25% utilisation", value: "~R3.2M/yr", green: true },
  { label: "Revenue at 15% utilisation", value: "~R1.9M/yr" },
  { label: "Gross margin (off-grid solar)", value: "65–72%", green: true },
  { label: "Payback — unlevered", value: "4–6 years" },
  { label: "Payback — with DBSA financing", value: "2.5–3.5 years", green: true },
];

const challenges = [
  { icon: AlertTriangle, title: "Load shedding", detail: "Grid-only charging commercially unviable. Need minimum 8–12 hours battery backup. Off-grid solar+battery is non-negotiable for reliable service." },
  { icon: MapPin, title: "Infrastructure concentration", detail: "150–200 public points concentrated in Gauteng, Cape Town and key N-route corridors. N3 Joburg–Durban is highest priority corridor." },
  { icon: TrendingUp, title: "Grid connection costs", detail: "R500K–R2M per site and 6–18 months lead time — makes grid-tied sites slow and expensive. Off-grid solar sidesteps both constraints." },
  { icon: AlertTriangle, title: "Capex intensity", detail: "Full off-grid highway site R5.5M–R9.3M. Civil works and grid connection add 30–80% to hardware costs. DFI financing critical to economics." },
  { icon: AlertTriangle, title: "Vandalism & security", detail: "Hardware theft and cable vandalism a recurring issue at unattended sites. Site design and monitoring infrastructure required." },
  { icon: Zap, title: "Connector fragmentation", detail: "Type 2 (AC) and CCS2 (DC) dominant; CHAdeMO declining; Tesla proprietary. Dual-standard CCS2+Type 2 deployment is now the SA market standard." },
];

export default function ChargingInfraPage() {
  return (
    <Page theme={theme}>
      <Kicker theme={theme}>Section 2 — The SA EV market</Kicker>
      <PageTitle>Charging infrastructure</PageTitle>
      <Lede>
        South Africa has fewer than 200 public charging points serving 60 million people. The
        constraint is not technology — it is grid reliability and upfront capex. The CHARGE/DBSA
        R100M deal has proven the bankable model: off-grid solar, DFI-financed, highway-first.
      </Lede>

      <SectionLabel theme={theme}>Charger types &amp; cost benchmarks</SectionLabel>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {chargerTypes.map((ct) => (
          <div key={ct.name} className="bg-white/[0.04] border border-white/10 rounded-xl p-5">
            <div className={`text-lg font-bold ${ct.color}`}>{ct.power}</div>
            <div className="text-sm font-semibold mt-1">{ct.name}</div>
            <div className="text-xs text-gray-400 mt-3 space-y-1">
              <div className="flex justify-between">
                <span className="text-gray-500">Charge time</span>
                <span>{ct.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Hardware cost</span>
                <span>{ct.cost}</span>
              </div>
            </div>
            <p className="text-[10px] text-gray-500 mt-3 border-t border-white/5 pt-3">{ct.useCase}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div>
          <SectionLabel theme={theme}>Off-grid highway site economics</SectionLabel>
          <div className="bg-white/[0.04] border border-white/10 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className={`w-4 h-4 ${theme.kicker}`} />
              <span className="text-xs font-semibold">CHARGE benchmark · 2× 100kW DC, off-grid</span>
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
                  <span className={row.green ? "text-emerald-300 font-medium" : row.bold ? "text-orange-300" : ""}>
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-[10px] text-gray-500 mt-4 pt-3 border-t border-white/5">
              At R9.15/kWh tariff (CHARGE rate). Revenue scales with utilisation. IONITY EUR benchmark
              equivalent = R60M–R100M/site at European HPC scale.
            </p>
          </div>
        </div>

        <div>
          <SectionLabel theme={theme}>Key deployment challenges</SectionLabel>
          <div className="space-y-3">
            {challenges.map((ch) => {
              const Icon = ch.icon;
              return (
                <div key={ch.title} className="flex gap-3 bg-white/[0.03] border border-white/8 rounded-xl p-4">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${theme.icon}`}>
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">{ch.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{ch.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Page>
  );
}
