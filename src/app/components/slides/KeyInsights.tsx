import { Page, Kicker, PageTitle, Lede, themes } from "./primitives";
import { TrendingUp, Zap, AlertTriangle, Car, Factory } from "lucide-react";

const theme = themes.emerald;

const insights = [
  {
    icon: TrendingUp,
    title: "SA EV market is at an inflection point",
    body: "A 150% tax incentive from March 2026 is expected to unlock ~R500bn in EV investment. Record 389 EV registrations in March 2026; NAAMSA projects 30,000+ on SA roads by 2030. Government JET commitment and NERSA framework development signal structural tailwinds.",
    proof: "R500bn investment unlock · 30,000+ EVs projected by 2030 · NAAMSA",
  },
  {
    icon: Zap,
    title: "Charging infrastructure is the single biggest constraint",
    body: "Fewer than 200 public charging points serve 60 million people — acute undersupply that is both a problem and an opportunity. CHARGE's R100M DBSA deal proves the off-grid solar + DFI financing model is bankable. Highway corridor spacing of 150–200km is the near-term deployment priority.",
    proof: "<200 public points · R100M DBSA facility · 60–75% gross margin off-grid sites",
  },
  {
    icon: AlertTriangle,
    title: "First-mover window is open but narrowing fast",
    body: "CHARGE has only 3 live sites with 120 planned — the market is not yet consolidated. But BP Pulse, with 600+ SA forecourts and $1B+ globally committed through 2030, is the single biggest latent threat. The winning entrant needs 5–10 DFI-financed anchor highway sites before BP activates aggressively.",
    proof: "CHARGE 3 live / 120 planned · BP Pulse 600 SA forecourts · $1B+ committed",
  },
  {
    icon: Car,
    title: "The WesBank opportunity is larger than financing alone",
    body: "EV finance + home charging + solar/battery + fleet advisory + insurance + carbon credits = an integrated mobility ecosystem. The eBucks fuel benefit can be converted to a WesBank EV upfront deposit, reducing DIC and improving ROC. Carbon credits and GTSY DFI funding create additional structural advantages no pure CPO can offer.",
    proof: "150% tax benefit · 15bps GTSY discount · carbon credit offset model",
  },
  {
    icon: Factory,
    title: "Fleet electrification is the commercial gateway",
    body: "Commercial fleets have a calculable ROI and predictable routes — no range anxiety. Enterprise clients face ESG mandates. Fleet electrification advisory + depot charging financing + carbon reporting creates a sticky, high-margin B2B platform with repeat revenue. ChargePoint's 82% Fortune 50 penetration proves the enterprise SaaS model at scale.",
    proof: "ChargePoint 82% Fortune 50 · B2B subscription model · fleet ESG mandates",
  },
];

export default function KeyInsightsPage() {
  return (
    <Page theme={theme}>
      <Kicker theme={theme}>Executive summary</Kicker>
      <PageTitle>Five truths shaping South Africa's EV transition</PageTitle>
      <Lede>
        South Africa's EV market is real, growing and constrained by infrastructure — not demand. The
        winners will combine DFI-financed off-grid charging, integrated financial products and fleet
        electrification capability. WesBank's existing balance sheet, dealer network and data assets
        make it the natural platform to own the full EV transition journey.
      </Lede>

      <div className="space-y-3">
        {insights.map((ins, i) => {
          const Icon = ins.icon;
          return (
            <div
              key={ins.title}
              className="flex gap-4 bg-white/[0.04] border border-white/10 rounded-xl p-5"
            >
              <div className="flex flex-col items-center shrink-0">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${theme.icon}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-[10px] text-gray-600 mt-1.5 font-bold">{i + 1}</span>
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold tracking-tight">{ins.title}</h3>
                <p className="text-xs text-gray-400 mt-1.5">{ins.body}</p>
                <p className={`text-[10px] mt-2 ${theme.kicker}`}>▸ {ins.proof}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Page>
  );
}
