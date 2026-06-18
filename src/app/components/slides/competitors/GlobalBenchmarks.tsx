import { Page, Kicker, PageTitle, Lede, StatHero, Bullets, SectionLabel, themes } from "../primitives";
import { AlertTriangle } from "lucide-react";

const theme = themes.teal;

const benchmarks = [
  {
    name: "ChargePoint (NASDAQ: CHPT)",
    kicker: "World's largest independent EV network",
    oneLiner: "SaaS-based CPO network with 330,000+ ports. 82% of Fortune 50 are customers. The benchmark for enterprise B2B white-label charging-as-a-service.",
    meta: ["330,000+ ports", "SaaS model", "82% Fortune 50", "FY2024 ~$506M revenue"],
    stats: [
      { value: "330K+", label: "Network ports" },
      { value: "424M", label: "Charges delivered" },
      { value: "82%", label: "Fortune 50 customers" },
      { value: "$506M", label: "FY2024 revenue" },
    ],
    lessons: ["SaaS/white-label network model generates recurring revenue vs one-off hardware sales", "Enterprise B2B penetration is the highest-margin channel", "Express Solo (April 2026) shows move to simpler hardware for cost reduction", "Applicable in SA as white-label charging-as-a-service for corporate campuses"],
    alert: false,
  },
  {
    name: "BP Pulse (Global)",
    kicker: "⚠ Highest latent threat to SA market",
    oneLiner: "100,000+ charge points globally. $1B+ committed through 2030. Only ~20 SA points live today but 600 SA forecourts available. The biggest single risk to the SA charging market.",
    meta: ["100,000+ global points", "$1B+ through 2030", "30+ countries", "FleetCharge + Hertz + Uber partnerships"],
    stats: [
      { value: "100K+", label: "Global charge points" },
      { value: "$1B+", label: "Committed through 2030" },
      { value: "600", label: "SA forecourts (latent)" },
      { value: "300kW", label: "Pulse Ultra max" },
    ],
    lessons: ["BP has the locations, capital and brand to dominate SA overnight if it moves aggressively", "Fleet partnerships (FleetCharge, Hertz, Uber) show the B2B fleet activation model", "SA window: BP has not yet activated its forecourt estate — creating a 12–24 month window", "Recommended response: anchor 5–10 highway sites via DFI before BP commits SA resources"],
    alert: true,
  },
  {
    name: "IONITY (Europe JV)",
    kicker: "Premium highway HPC benchmark",
    oneLiner: "BMW/Mercedes/Ford/VW/Hyundai/Goldman Sachs JV. 700+ stations across 24 European countries. Sets the benchmark for premium highway charging economics and partnership models.",
    meta: ["700+ stations", "24 European countries", "350kW HPC", "EUR 0.79/kWh retail"],
    stats: [
      { value: "700+", label: "HPC stations" },
      { value: "3,500+", label: "Charge points" },
      { value: "350kW", label: "Charging power" },
      { value: "EUR 17.99", label: "Monthly Passport" },
    ],
    lessons: ["OEM JV model distributes capex across multiple manufacturers — applicable for SA multi-OEM partnership", "Subscription (Passport EUR 17.99/month) creates predictable revenue on top of per-kWh", "Highway site valuation benchmark EUR 3–5M (SA equivalent R60M–R100M) sets investment scale", "SA needs IONITY-style highway backbone — 5–10 anchor sites on N1/N2/N4/N3 corridors"],
    alert: false,
  },
  {
    name: "ABB E-mobility",
    kicker: "World's leading charging hardware OEM",
    oneLiner: "Terra series 22kW–360kW. Dominates SA premium market via Rubicon. FY2024 ~CHF 500M E-mobility revenue. The hardware standard for serious CPO deployment in SA.",
    meta: ["Terra 22kW–360kW", "SA via Rubicon", "CHF 500M FY2024", "OCPP + ISO 15118"],
    stats: [
      { value: "CHF 500M", label: "FY2024 E-mobility revenue" },
      { value: "360kW", label: "Terra max output" },
      { value: "SA", label: "Via Rubicon distributor" },
      { value: "Plug & Charge", label: "ISO 15118 standard" },
    ],
    lessons: ["ABB or Siemens are the SA hardware choices — both available locally via Rubicon/Siemens SA", "Terra 360 (360kW) is the highest-output commercial charger available in SA today", "V2G (Vehicle-to-Grid) via Siemens Sicharge UC 300kW — future fleet energy arbitrage opportunity", "Recommended: source hardware via Rubicon (ABB) for proven SA track record"],
    alert: false,
  },
];

export default function GlobalBenchmarksPage() {
  return (
    <Page theme={theme}>
      <Kicker theme={theme}>Section 3 — Competitive benchmarks</Kicker>
      <PageTitle>Global charging benchmarks</PageTitle>
      <Lede>
        Four global operators set the strategic benchmarks for SA: ChargePoint for the SaaS/B2B
        model, BP Pulse for the latent threat, IONITY for the OEM JV highway model, and ABB for
        hardware. Each offers a lesson — and a risk — for the SA market.
      </Lede>

      <div className="space-y-6">
        {benchmarks.map((b) => (
          <div key={b.name}>
            {b.alert && (
              <div className="flex items-center gap-2 bg-red-500/10 border border-red-400/20 rounded-xl px-4 py-2.5 mb-3">
                <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                <p className="text-xs text-red-300">BP Pulse has not yet activated its 600 SA forecourts. This is the single most important competitive variable to monitor. When they do, the highway corridor market changes overnight.</p>
              </div>
            )}
            <StatHero theme={theme} kicker={b.kicker} title={b.name} oneLiner={b.oneLiner} meta={b.meta} stats={b.stats} />
            <div className="bg-white/[0.04] border border-white/10 rounded-xl p-5 -mt-3">
              <h4 className="text-xs font-semibold text-teal-300 mb-3">SA lessons &amp; relevance</h4>
              <div className="grid md:grid-cols-2 gap-x-8">
                <Bullets items={b.lessons.slice(0, 2)} />
                <Bullets items={b.lessons.slice(2)} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <SectionLabel theme={theme}>EVgo — US DC fast-charging benchmark</SectionLabel>
      <div className="bg-white/[0.04] border border-white/10 rounded-xl p-5">
        <div className="grid md:grid-cols-4 gap-4 mb-4">
          {[
            { v: "1,000+", l: "Fast-charging locations" },
            { v: "4,500+", l: "DC fast chargers" },
            { v: "$750M", l: "GM partnership" },
            { v: "$267M", l: "FY2024 revenue" },
          ].map((s) => (
            <div key={s.l} className="bg-black/20 rounded-xl p-3">
              <div className="text-lg font-bold text-teal-300">{s.v}</div>
              <div className="text-[10px] text-white/60 mt-0.5">{s.l}</div>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-400">Utility-owned highway DC fast-charging model directly mirrors CHARGE SA's strategy. GM $750M partnership shows OEM co-investment in charging infrastructure. SA relevance: WesBank can pursue similar OEM partnerships to co-fund highway site deployment.</p>
      </div>
    </Page>
  );
}
