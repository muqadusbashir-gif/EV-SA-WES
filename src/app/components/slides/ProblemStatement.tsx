import { Page, Kicker, PageTitle, Lede, SectionLabel, themes } from "./primitives";
import { User, Factory, TrendingDown } from "lucide-react";

const theme = themes.emerald;

const consumerProblems = [
  { n: 1, title: "High upfront purchase price", detail: "EVs cost 20–40% more than equivalent ICE vehicles before incentives. 25% import duty amplifies the gap for most models." },
  { n: 2, title: "Charging infrastructure confidence", detail: "Fewer than 200 public charge points nationally. Consumers cannot confidently plan long-distance trips without range anxiety." },
  { n: 3, title: "Range anxiety", detail: "SA's sparse charging network makes range anxiety rational, not psychological. Real risk of being stranded between cities." },
  { n: 4, title: "Battery degradation & resale value", detail: "No established SA secondary market for EVs. Consumers don't know what their EV will be worth in 4–5 years or when the battery needs replacing." },
  { n: 5, title: "Limited EV economics understanding", detail: "Most consumers don't know the total cost of ownership advantage of EVs. The fuel + service savings story is not being told effectively at the point of sale." },
  { n: 6, title: "Load shedding reliability concerns", detail: "Grid instability means consumers worry about being unable to charge. Off-grid solar charging resolves this but requires a separate investment." },
];

const fleetProblems = [
  { n: 1, title: "Calculating fleet electrification ROI", detail: "Fleet operators need route-specific, vehicle-specific TCO models to justify the investment. Generic numbers don't work for procurement decisions." },
  { n: 2, title: "Infrastructure deployment complexity", detail: "Installing depot charging requires grid upgrades, civil works, solar + battery feasibility — skills most fleet operators don't have in-house." },
  { n: 3, title: "Limited EV fleet financing structures", detail: "Standard commercial loan products don't account for battery residual value, ESG use-of-proceeds requirements or fleet transition staging." },
  { n: 4, title: "Charging downtime uncertainty", detail: "Fleet operators can't absorb unplanned charging downtime. Load shedding + charging failure risks make EV adoption operationally risky without a guarantee." },
];

const wesbankProblems = [
  { risk: "Digital disruptors", detail: "Fintech lenders offering faster approvals at lower margins are eroding the traditional dealer-finance relationship." },
  { risk: "OEM direct financing", detail: "OEM captive finance arms (BMW FS, Mercedes-Benz FS) are taking share in the premium segment — the very segment most likely to buy EVs first." },
  { risk: "Mobility-as-a-Service", detail: "Subscription, ride-hailing and car-sharing reduce the need for individual ownership — the traditional financing trigger event disappears." },
  { risk: "Reduced EV servicing revenue", detail: "EVs have fewer components, longer service intervals and no oil changes. The ancillary revenue that cross-subsidises finance relationships shrinks." },
];

export default function ProblemStatementPage() {
  return (
    <Page theme={theme}>
      <Kicker theme={theme}>Overview</Kicker>
      <PageTitle>The problem WesBank must solve</PageTitle>
      <Lede>
        Three interlocking problem sets define the EV transition challenge in South Africa. Consumer
        adoption barriers, fleet electrification complexity and WesBank's own structural revenue risk
        all point to the same strategic imperative: build an integrated EV ecosystem, not just a
        loan product.
      </Lede>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Consumer problems */}
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/15 flex items-center justify-center">
              <User className="w-4 h-4 text-emerald-300" />
            </div>
            <SectionLabel theme={theme}>Consumer barriers</SectionLabel>
          </div>
          <div className="space-y-2.5">
            {consumerProblems.map((p) => (
              <div key={p.n} className="bg-white/[0.04] border border-white/10 rounded-xl p-4">
                <div className="flex items-start gap-2.5">
                  <span className="text-[10px] font-bold text-emerald-400 w-4 shrink-0 mt-0.5">{p.n}</span>
                  <div>
                    <p className="text-xs font-semibold text-white">{p.title}</p>
                    <p className="text-xs text-gray-400 mt-1">{p.detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fleet problems */}
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-8 rounded-xl bg-orange-500/15 flex items-center justify-center">
              <Factory className="w-4 h-4 text-orange-300" />
            </div>
            <SectionLabel theme={theme}>Fleet &amp; business barriers</SectionLabel>
          </div>
          <div className="space-y-2.5">
            {fleetProblems.map((p) => (
              <div key={p.n} className="bg-white/[0.04] border border-white/10 rounded-xl p-4">
                <div className="flex items-start gap-2.5">
                  <span className="text-[10px] font-bold text-orange-400 w-4 shrink-0 mt-0.5">{p.n}</span>
                  <div>
                    <p className="text-xs font-semibold text-white">{p.title}</p>
                    <p className="text-xs text-gray-400 mt-1">{p.detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 bg-orange-500/10 border border-orange-400/20 rounded-xl p-4">
            <p className="text-xs font-semibold text-orange-300 mb-1">The fleet opportunity</p>
            <p className="text-xs text-gray-300">Fleets are the highest-value near-term customer. Predictable routes, creditworthy counterparties, large financed assets, ESG mandates from corporate boards. But they need advisory + infrastructure support, not just a loan.</p>
          </div>
        </div>

        {/* WesBank's own problem */}
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-8 rounded-xl bg-red-500/15 flex items-center justify-center">
              <TrendingDown className="w-4 h-4 text-red-300" />
            </div>
            <SectionLabel theme={theme}>WesBank's structural risk</SectionLabel>
          </div>
          <div className="space-y-2.5 mb-4">
            {wesbankProblems.map((p) => (
              <div key={p.risk} className="bg-white/[0.04] border border-white/10 rounded-xl p-4">
                <p className="text-xs font-semibold text-red-300">{p.risk}</p>
                <p className="text-xs text-gray-400 mt-1">{p.detail}</p>
              </div>
            ))}
          </div>
          <div className="bg-emerald-500/10 border border-emerald-400/20 rounded-xl p-4">
            <p className="text-xs font-semibold text-emerald-300 mb-2">The required repositioning</p>
            <div className="space-y-1.5 text-xs text-gray-300">
              <div className="flex items-center gap-2">
                <span className="text-red-400 line-through text-[10px]">"Vehicle finance provider"</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-300 font-semibold">
                <span>▸</span>
                <span>"Integrated mobility &amp; energy financing platform"</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Page>
  );
}
