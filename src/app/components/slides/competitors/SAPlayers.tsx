import { Page, Kicker, PageTitle, Lede, StatHero, Bullets, themes } from "../primitives";
import { AlertTriangle } from "lucide-react";

const theme = themes.teal;

const players = [
  {
    name: "CHARGE (Zero Carbon Charge)",
    kicker: "Highest priority SA competitor",
    oneLiner: "First SA operator to secure DFI financing (R100M DBSA). Fully off-grid solar+battery model. Only 3 live sites but 120 planned along highway corridors.",
    meta: ["Live: May 2026", "DBSA R100M facility", "ABB DC fast chargers", "N3 corridor focus"],
    stats: [
      { value: "3", label: "Live sites" },
      { value: "120", label: "Planned" },
      { value: "R9.15", label: "Per kWh" },
      { value: "R100M", label: "DBSA facility" },
    ],
    moat: ["Fully off-grid solar + battery — immune to load shedding", "DFI financing at scale (DBSA R100M precedent)", "First-mover on N3 Joburg–Durban highway corridor", "288 EVs charged, 11,196 kWh sold in May 2026 alone"],
    weakness: ["Very early stage — 3 live sites only", "Premium R9.15/kWh tariff may deter cost-sensitive drivers", "Geographic concentration on N3 corridor", "No integrated financing product"],
    alert: false,
  },
  {
    name: "GridCars",
    kicker: "Longest-established SA network",
    oneLiner: "Pioneer of SA EV charging with 60–80+ charge points nationally. CPO + network/roaming platform operator with OCPP 1.6 integration and AutoTrader partnerships.",
    meta: ["60–80+ charge points", "CPO + network platform", "AutoTrader partnership", "OCPP 1.6"],
    stats: [
      { value: "60–80+", label: "Charge points" },
      { value: "R3–R10", label: "Per kWh (range)" },
      { value: "OCPP 1.6", label: "Protocol" },
      { value: "National", label: "Coverage" },
    ],
    moat: ["Longest-established network brand recognition in SA", "CPO + white-label network/roaming platform capability", "AutoTrader data partnership for EV consumer reach", "Broadest geographic coverage of any SA CPO"],
    weakness: ["Grid-dependent — vulnerable to load shedding", "Older, slower DC charging capability", "No DFI-scale financing secured", "Network age may require hardware refresh investment"],
    alert: false,
  },
  {
    name: "BP Pulse SA",
    kicker: "⚠ Highest latent threat in SA",
    oneLiner: "Fewer than 20 live points today, but 600+ SA forecourts available and $1B+ committed globally through 2030. If BP activates aggressively, it compresses the highway corridor market overnight.",
    meta: ["<20 live points now", "600+ SA forecourts latent", "$1B+ globally committed", "Pulse Ultra 150–300kW"],
    stats: [
      { value: "<20", label: "Live SA points" },
      { value: "600+", label: "SA forecourts (latent)" },
      { value: "$1B+", label: "Global commitment" },
      { value: "300kW", label: "Pulse Ultra max" },
    ],
    moat: ["600 SA forecourts = unmatched location network if deployed", "BP parent: global scale, $1B+ EV commitment, retail expertise", "Pulse Ultra 150–300kW capability exceeds all current SA competition", "FleetCharge, Hertz, Uber partnerships globally"],
    weakness: ["Slow rollout pace to date in SA (internal fuel sales conflict)", "Grid-dependent model requires Eskom reliability improvement", "No announced SA DFI deal yet", "Forecourt-to-charger conversion still requires significant capex"],
    alert: true,
  },
];

export default function SAPlayersPage() {
  return (
    <Page theme={theme}>
      <Kicker theme={theme}>Section 3 — Competitive benchmarks</Kicker>
      <PageTitle>SA charge point operators — deep profiles</PageTitle>
      <Lede>
        CHARGE has the DFI advantage and off-grid moat. GridCars has the established network.
        BP Pulse has the locations — but not yet the deployment urgency. Monitor BP Pulse above
        all others; a single strategic activation decision changes the SA landscape entirely.
      </Lede>

      <div className="space-y-6">
        {players.map((p) => (
          <div key={p.name}>
            {p.alert && (
              <div className="flex items-center gap-2 bg-red-500/10 border border-red-400/20 rounded-xl px-4 py-2.5 mb-3">
                <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                <p className="text-xs text-red-300">BP Pulse SA is the single biggest competitive risk. If BP activates its 600 forecourts, no other SA entrant can match its network density. Timing of entry is critical.</p>
              </div>
            )}
            <StatHero theme={theme} kicker={p.kicker} title={p.name} oneLiner={p.oneLiner} meta={p.meta} stats={p.stats} />
            <div className="grid md:grid-cols-2 gap-4 -mt-3">
              <div className="bg-white/[0.04] border border-white/10 rounded-xl p-5">
                <h4 className="text-xs font-semibold text-teal-300 mb-3">Competitive moat</h4>
                <Bullets items={p.moat} />
              </div>
              <div className="bg-white/[0.04] border border-white/10 rounded-xl p-5">
                <h4 className="text-xs font-semibold text-red-300 mb-3">Weaknesses</h4>
                <Bullets items={p.weakness} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </Page>
  );
}
