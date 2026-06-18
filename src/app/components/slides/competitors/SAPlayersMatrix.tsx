import { Page, Kicker, PageTitle, Lede, SectionLabel, themes } from "../primitives";

const theme = themes.teal;

const players = [
  {
    name: "CHARGE",
    funding: "R100M DBSA",
    livePts: "3",
    planned: "120",
    model: "Owner-op off-grid",
    pricing: "R9.15/kWh",
    infra: "ABB DC + solar+battery",
    threat: "High",
    threatColor: "text-orange-300 bg-orange-500/10",
  },
  {
    name: "GridCars",
    funding: "Private",
    livePts: "60–80",
    planned: "TBD",
    model: "CPO + network platform",
    pricing: "R3–R10/kWh",
    infra: "OCPP 1.6, grid-dependent",
    threat: "Medium",
    threatColor: "text-amber-300 bg-amber-500/10",
  },
  {
    name: "Shell Recharge SA",
    funding: "Shell parent",
    livePts: "10–20",
    planned: "TBD",
    model: "Forecourt-based",
    pricing: "R7–R9/kWh",
    infra: "ABB Terra DC 50–150kW",
    threat: "Medium",
    threatColor: "text-amber-300 bg-amber-500/10",
  },
  {
    name: "BP Pulse SA",
    funding: "BP parent ($1B+ global)",
    livePts: "<20",
    planned: "600 forecourts (latent)",
    model: "Forecourt (latent)",
    pricing: "TBD",
    infra: "Pulse Ultra 150–300kW",
    threat: "VERY HIGH",
    threatColor: "text-red-300 bg-red-500/10",
  },
  {
    name: "Tesla SA",
    funding: "Tesla parent",
    livePts: "2–4",
    planned: "TBD",
    model: "OEM-only network",
    pricing: "Tesla rates",
    infra: "V3 Supercharger 250kW",
    threat: "Low",
    threatColor: "text-gray-400 bg-white/5",
  },
  {
    name: "Rubicon / ABB SA",
    funding: "Private",
    livePts: "N/A",
    planned: "N/A",
    model: "Hardware distributor",
    pricing: "Hardware sales",
    infra: "Terra 53 / 124 / 360",
    threat: "Partner",
    threatColor: "text-emerald-300 bg-emerald-500/10",
  },
];

const dimensions = [
  { key: "speeds", label: "Speed differentiation", items: ["CHARGE: 120 sites highway rollout", "GridCars: 60–80 AC-heavy, slower DC", "BP Pulse: 150–300kW when activated", "Tesla: 250kW but Tesla-only"] },
  { key: "moats", label: "Competitive moats", items: ["CHARGE: off-grid + DFI scale + first N3 mover", "GridCars: established network + AutoTrader data", "BP Pulse: 600 forecourt locations + parent backing", "Tesla: brand loyalty + V3/V4 tech lead"] },
  { key: "gaps", label: "Shared weaknesses", items: ["All SA players lack nationwide coverage", "No SA player offers integrated financing + charging", "Grid dependency remains a risk for non-solar operators", "No SA player has fleet-specific B2B depot solution at scale"] },
];

export default function SAPlayersMatrixPage() {
  return (
    <Page theme={theme}>
      <Kicker theme={theme}>Section 3 — Competitive benchmarks</Kicker>
      <PageTitle>SA charge point operator comparison</PageTitle>
      <Lede>
        Six players make up the SA charging landscape. Only CHARGE has secured DFI financing and
        operates fully off-grid. BP Pulse's 600 dormant forecourts represent an overnight market
        disruption risk if activated aggressively.
      </Lede>

      <div className="overflow-x-auto rounded-xl border border-white/10 mb-10">
        <table className="w-full text-xs min-w-[800px]">
          <thead>
            <tr className="border-b border-white/10 bg-white/[0.02]">
              <th className="text-left px-4 py-3 text-gray-400 font-medium">Player</th>
              <th className="text-left px-4 py-3 text-gray-400 font-medium">Funding</th>
              <th className="text-right px-4 py-3 text-gray-400 font-medium">Live pts</th>
              <th className="text-right px-4 py-3 text-gray-400 font-medium">Planned</th>
              <th className="text-left px-4 py-3 text-gray-400 font-medium">Model</th>
              <th className="text-right px-4 py-3 text-gray-400 font-medium">Pricing</th>
              <th className="text-center px-4 py-3 text-gray-400 font-medium">Threat level</th>
            </tr>
          </thead>
          <tbody>
            {players.map((p, i) => (
              <tr key={p.name} className={i % 2 === 0 ? "bg-white/[0.02]" : ""}>
                <td className="px-4 py-3 font-semibold text-white">{p.name}</td>
                <td className="px-4 py-3 text-gray-400">{p.funding}</td>
                <td className="px-4 py-3 text-right text-gray-300">{p.livePts}</td>
                <td className="px-4 py-3 text-right text-gray-300">{p.planned}</td>
                <td className="px-4 py-3 text-gray-400">{p.model}</td>
                <td className="px-4 py-3 text-right text-gray-300">{p.pricing}</td>
                <td className="px-4 py-3 text-center">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${p.threatColor}`}>
                    {p.threat}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <SectionLabel theme={theme}>Competitive landscape analysis</SectionLabel>
      <div className="grid md:grid-cols-3 gap-4">
        {dimensions.map((d) => (
          <div key={d.key} className="bg-white/[0.04] border border-white/10 rounded-xl p-5">
            <h3 className="text-xs font-semibold text-white mb-3">{d.label}</h3>
            <ul className="space-y-2">
              {d.items.map((item, i) => (
                <li key={i} className="text-xs text-gray-400 flex gap-2">
                  <span className="text-teal-500 mt-0.5 shrink-0">▸</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Page>
  );
}
