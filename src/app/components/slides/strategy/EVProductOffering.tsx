import { Page, Kicker, PageTitle, Lede, SectionLabel, themes } from "../primitives";
import { Zap, TrendingUp, Leaf, Home, Shield, RefreshCw } from "lucide-react";

const theme = themes.violet;

const ebucksLevels = [
  { level: "1", base: "R0.15", plusIns: "R0.25", plusFin: "R0.25", max: "R0.35" },
  { level: "2", base: "R0.30", plusIns: "R0.50", plusFin: "R0.50", max: "R0.70" },
  { level: "3", base: "R0.60", plusIns: "R1.00", plusFin: "R1.00", max: "R1.40" },
  { level: "4", base: "R1.50", plusIns: "R2.50", plusFin: "R2.50", max: "R3.50" },
  { level: "5", base: "R3.00", plusIns: "R5.00", plusFin: "R5.00", max: "R7.00" },
];

const structuralAdvantages = [
  {
    icon: Leaf,
    title: "Carbon credits",
    detail: "Customers cede carbon credit rights to bank at loan origination. Bank earns carbon credits on EV book and offsets its own emissions. Customers receive 80% of carbon tax rate as upfront benefit.",
    color: "text-emerald-300",
    bg: "bg-emerald-500/15",
  },
  {
    icon: TrendingUp,
    title: "GTSY DFI funding benefit",
    detail: "Group Treasury raises DFI funding for sustainable assets. EVs financed at 15bps discount calculated as upfront benefit to customer. Dual win: DFI use-of-proceeds met + customer gets structural rate advantage.",
    color: "text-sky-300",
    bg: "bg-sky-500/15",
  },
  {
    icon: Zap,
    title: "eBucks upfront benefit",
    detail: "Customer's annual eBucks petrol spend converted to present value. Offered as upfront deposit (100% of benefit) or upfront eBucks credit (70% of benefit). FNB/RMB account required for eBucks portion.",
    color: "text-violet-300",
    bg: "bg-violet-500/15",
  },
];

const expandedProducts = [
  {
    icon: Shield,
    title: "Battery Assurance Product",
    tag: "Addresses #1 EV adoption barrier",
    tagColor: "bg-rose-500/10 text-rose-300 border-rose-400/20",
    color: "text-rose-300",
    bg: "bg-rose-500/15",
    features: [
      "Battery health guarantee — minimum SoH% at each contractual milestone",
      "Extended battery warranty beyond OEM coverage period",
      "Trade-in guarantee based on certified battery health at settlement",
      "Battery replacement cost protection up to agreed threshold",
    ],
    differentiator: "Addresses the single biggest psychological barrier to EV adoption: 'What if the battery fails and kills my resale value?' No other SA financier offers this product today.",
  },
  {
    icon: RefreshCw,
    title: "EV Subscription Platform",
    tag: "New ownership model",
    tagColor: "bg-sky-500/10 text-sky-300 border-sky-400/20",
    color: "text-sky-300",
    bg: "bg-sky-500/15",
    features: [
      "Monthly all-inclusive EV subscription — vehicle + insurance + maintenance",
      "Flexible upgrade options at 12, 24 or 36 months",
      "No balloon payment risk — structured swap at contract end",
      "Ideal for corporate fleets, younger urban professionals",
    ],
    differentiator: "Removes all barriers to EV trial: no ownership commitment, no residual value risk, no service complexity. Targets younger consumers and corporates who prefer OPEX over CAPEX.",
  },
  {
    icon: Home,
    title: "Home Charging Finance Bundle",
    tag: "One monthly payment",
    tagColor: "bg-amber-500/10 text-amber-300 border-amber-400/20",
    color: "text-amber-300",
    bg: "bg-amber-500/15",
    features: [
      "EV vehicle finance + home charger installation in a single loan",
      "Optional solar panel (5–10kWp) and battery storage add-on",
      "Partner network: solar installers, energy providers, charger manufacturers",
      "Single monthly debit order — one seamless ownership experience",
    ],
    differentiator: "The only SA product that solves vehicle + charging + energy in one financial product. 'One monthly payment' is a powerful consumer proposition that eliminates decision paralysis.",
  },
];

export default function EVProductOfferingPage() {
  return (
    <Page theme={theme}>
      <Kicker theme={theme}>Section 4 — WesBank EV strategy</Kicker>
      <PageTitle>EV product offering</PageTitle>
      <Lede>
        WesBank's EV product suite goes far beyond an EV loan. Five interlocking products address
        every adoption barrier: eBucks fuel benefit as deposit, carbon credits, GTSY DFI discount,
        battery assurance, subscription and home charging bundled into one monthly payment.
      </Lede>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <div>
          <SectionLabel theme={theme}>eBucks EV fuel benefit (75% pass-through)</SectionLabel>
          <p className="text-xs text-gray-400 mb-4">75% of the standard eBucks fuel benefit redirected to EV purchasers. Per-litre-equivalent benefit by reward level.</p>
          <div className="overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03]">
                  <th className="text-left px-3 py-2.5 text-gray-400 font-medium">Level</th>
                  <th className="text-right px-3 py-2.5 text-gray-400 font-medium">Base</th>
                  <th className="text-right px-3 py-2.5 text-gray-400 font-medium">+ Insurance</th>
                  <th className="text-right px-3 py-2.5 text-gray-400 font-medium">+ Finance</th>
                  <th className="text-right px-3 py-2.5 text-gray-400 font-medium">Max</th>
                </tr>
              </thead>
              <tbody>
                {ebucksLevels.map((row, i) => (
                  <tr key={row.level} className={i % 2 === 0 ? "bg-white/[0.02]" : ""}>
                    <td className="px-3 py-2.5 font-semibold text-violet-300">Level {row.level}</td>
                    <td className="px-3 py-2.5 text-right text-gray-300">{row.base}</td>
                    <td className="px-3 py-2.5 text-right text-gray-300">{row.plusIns}</td>
                    <td className="px-3 py-2.5 text-right text-gray-300">{row.plusFin}</td>
                    <td className="px-3 py-2.5 text-right font-semibold text-emerald-300">{row.max}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[10px] text-gray-500 mt-2">Per litre equivalent. EV purchasers receive 75% of full fuel benefit redirected as EV charging credit or upfront deposit.</p>
        </div>

        <div>
          <SectionLabel theme={theme}>Structural advantages — triple-stacked benefit</SectionLabel>
          <div className="space-y-3">
            {structuralAdvantages.map((b) => {
              const Icon = b.icon;
              return (
                <div key={b.title} className="bg-white/[0.04] border border-white/10 rounded-xl p-4">
                  <div className="flex gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${b.bg}`}>
                      <Icon className={`w-4 h-4 ${b.color}`} />
                    </div>
                    <div>
                      <p className={`text-xs font-semibold ${b.color} mb-1`}>{b.title}</p>
                      <p className="text-xs text-gray-400">{b.detail}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-3 bg-violet-500/10 border border-violet-400/20 rounded-xl p-4">
            <p className="text-xs font-semibold text-violet-300 mb-1">Scheme mechanism</p>
            <p className="text-xs text-gray-300">Customer applies via EV calculator → online scheme removes DIC → lower fees + higher ROC. Stack all three benefits: eBucks deposit + carbon credit upfront + GTSY 15bps rate advantage.</p>
          </div>
        </div>
      </div>

      <SectionLabel theme={theme}>Expanded product suite — differentiated offers</SectionLabel>
      <div className="grid md:grid-cols-3 gap-4">
        {expandedProducts.map((p) => {
          const Icon = p.icon;
          return (
            <div key={p.title} className="bg-white/[0.04] border border-white/10 rounded-2xl p-5 flex flex-col">
              <div className="flex items-start justify-between mb-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${p.bg}`}>
                  <Icon className={`w-4 h-4 ${p.color}`} />
                </div>
                <span className={`text-[9px] px-1.5 py-0.5 rounded-full border font-medium ${p.tagColor}`}>{p.tag}</span>
              </div>
              <h3 className={`text-sm font-semibold mb-3 ${p.color}`}>{p.title}</h3>
              <ul className="space-y-1.5 flex-1 mb-4">
                {p.features.map((f, i) => (
                  <li key={i} className="flex gap-2 text-xs text-gray-400">
                    <span className={`${p.color} shrink-0 mt-0.5`}>▸</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="border-t border-white/5 pt-3">
                <p className="text-[10px] text-gray-300"><span className={`font-semibold ${p.color}`}>Differentiator: </span>{p.differentiator}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Page>
  );
}
