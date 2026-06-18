import { Page, Kicker, PageTitle, Lede, SectionLabel, themes } from "../primitives";
import { Heart, Bell, Shield, Smartphone, Star, RefreshCw, Target, Users, Zap, Lock } from "lucide-react";

const theme = themes.violet;

const designPrinciples = [
  { icon: Target, title: "Full-lifecycle retention", body: "Always-on, end-to-end — starting before the sale, through every stage of the contract, right up to renewal or settlement. Not an end-of-term campaign.", color: "text-violet-300", bg: "bg-violet-500/15" },
  { icon: Users, title: "Customer-centric & data-driven", body: "CVM systems, data analytics and real-time triggers understand each customer's evolving situation — targeting interventions that anticipate needs with timely, personalised offers.", color: "text-sky-300", bg: "bg-sky-500/15" },
  { icon: Zap, title: "Integrated, not isolated", body: "Retention as a system of coordinated initiatives across all channels and functions — sales, credit, collections, pricing, partnerships — unified under a single strategic framework.", color: "text-amber-300", bg: "bg-amber-500/15" },
  { icon: Lock, title: "Value & trust at the core", body: "Continuously demonstrate value — financial benefit, convenience, loyalty rewards. Build trust through transparent communication. Staying with WesBank must always feel like the best option.", color: "text-emerald-300", bg: "bg-emerald-500/15" },
];

const pillars = [
  {
    n: 1, icon: Heart, color: "text-pink-300", bg: "bg-pink-500/15",
    title: "Early life onboarding & trust",
    initiatives: ["Digital welcome journey — app, SMS, WhatsApp within 24hrs", "Payment setup education — first debit order success, schedule explanation", "Confidence-building: 'You made a smart choice' post-purchase messaging", "Insurance & service plan alignment nudges within 30 days", "Data capture to baseline customer preferences for future targeting"],
    outcome: "Customers feel valued from day one — reducing early attrition while building the data foundation for later CVM triggers.",
  },
  {
    n: 2, icon: Bell, color: "text-violet-300", bg: "bg-violet-500/15",
    title: "Always-on CVM-led engagement",
    initiatives: ["Early warning: missed debit → WhatsApp nudge → payment holiday offer (prevents arrears)", "Equity trigger: positive LTV → refinance/upgrade offer (turns strength into repeat business)", "Behavioural nudge: 12 months perfect payments → loyalty interest rate reduction notification", "Next-Best-Action (NBA) personalised offers via propensity models in real time"],
    outcome: "Shifts WesBank from one-off campaigns to continuous lifecycle management — every customer proactively managed at optimal moments.",
  },
  {
    n: 3, icon: Shield, color: "text-amber-300", bg: "bg-amber-500/15",
    title: "Integrated save & recover",
    initiatives: ["Pre-arrears to 30 DPD: digital-first nudges — WhatsApp self-cure prompts (non-intrusive, high conversion)", "30–60 DPD: specialist retention team (not standard collectors) — term extensions, installment reductions", "60+ DPD: senior retention specialists — last line of defence, controlled exit management where unavoidable", "Churned customers tagged 'rehireable' — systematic win-back pipeline"],
    outcome: "Integrating retention with collections raises 'save rates' — more customers return to good standing and fewer write-offs. Goodwill preserved even on exits.",
  },
  {
    n: 4, icon: Smartphone, color: "text-sky-300", bg: "bg-sky-500/15",
    title: "Omnichannel retention",
    initiatives: ["App/portal: balance tracking, settlement quotes, refinance checks, payment adjustments — self-service first", "In-app vehicle equity dashboard: 'Your equity: 15% — upgrade eligible in 12 months'", "Telephony reserved for complex/high-value cases — specialist unit, KPI = save rate not collections volume", "Outbound 'health check' calls for high-risk triggers; concierge service for premium fleet clients"],
    outcome: "Digital scales retention cost-efficiently; human touchpoints deliver personalised care where it matters — consistent experience across channels.",
  },
  {
    n: 5, icon: Star, color: "text-emerald-300", bg: "bg-emerald-500/15",
    title: "Loyalty value proposition & dynamic pricing",
    initiatives: ["Loyalty dividend: interest rate reduction / fee waiver for perfect payment history (rewards good behaviour)", "Pre-emptive pricing: proactive rate offer before competitor's churn window opens", "Flexible structures: Guaranteed Future Value (GFV), payment holidays, early refinance without penalty", "Value-added bundles: insurance, maintenance, eBucks accrual embedded in finance contract for stickiness"],
    outcome: "Makes loyalty financially rewarding — the combined value of staying with WesBank is impossible for a competitor to match on interest rate alone.",
  },
  {
    n: 6, icon: RefreshCw, color: "text-teal-300", bg: "bg-teal-500/15",
    title: "Ecosystem & repeat business",
    initiatives: ["'Always Upgrade' programme: positive equity trigger at 36–48 months → trade-in + new finance (no loan gap)", "Cross-product: FNB credit cards, deposits, insurance — deeper FRG ecosystem ties", "Dealer incentives: referral bonuses for repeat WesBank financing at point of next vehicle sale", "Loyalty tiers (Gold/Platinum): preferential rates, expedited approval, discounted maintenance for multi-cycle customers"],
    outcome: "Retention becomes synonymous with repeat sales. Customers instinctively turn to WesBank for every vehicle finance need — the 'always on' loyalty loop.",
  },
];

export default function CustomerRetentionPage() {
  return (
    <Page theme={theme}>
      <Kicker theme={theme}>Section 4 — WesBank EV strategy</Kicker>
      <PageTitle>Customer retention strategy</PageTitle>

      <div className="bg-violet-500/10 border border-violet-400/20 rounded-2xl px-6 py-4 mb-6">
        <p className="text-[10px] tracking-widest uppercase text-violet-300 font-semibold mb-1">Strategic ambition</p>
        <p className="text-sm text-white font-medium leading-relaxed">Transition from <span className="line-through text-gray-500">"loan approval and exit"</span> to <span className="text-violet-300 font-semibold">"mobility relationship management"</span> — where every interaction, from pre-sale to renewal, is leveraged to drive loyalty, lifetime value, repeat financing and cross-selling.</p>
      </div>

      <SectionLabel theme={theme}>Four design principles</SectionLabel>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        {designPrinciples.map((p) => {
          const Icon = p.icon;
          return (
            <div key={p.title} className="bg-white/[0.04] border border-white/10 rounded-xl p-4">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-3 ${p.bg}`}>
                <Icon className={`w-4 h-4 ${p.color}`} />
              </div>
              <h3 className={`text-xs font-semibold mb-2 ${p.color}`}>{p.title}</h3>
              <p className="text-xs text-gray-400">{p.body}</p>
            </div>
          );
        })}
      </div>

      <SectionLabel theme={theme}>Six retention pillars</SectionLabel>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {pillars.map((p) => {
          const Icon = p.icon;
          return (
            <div key={p.n} className="bg-white/[0.04] border border-white/10 rounded-xl p-5 flex flex-col">
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${p.bg}`}>
                  <Icon className={`w-4 h-4 ${p.color}`} />
                </div>
                <div>
                  <span className={`text-[9px] font-bold uppercase ${p.color}`}>Pillar {p.n}</span>
                  <h3 className="text-xs font-semibold text-white">{p.title}</h3>
                </div>
              </div>
              <ul className="space-y-1.5 flex-1 mb-3">
                {p.initiatives.map((item, i) => (
                  <li key={i} className="flex gap-2 text-xs text-gray-400">
                    <span className={`${p.color} mt-0.5 shrink-0 text-[10px]`}>▸</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="border-t border-white/5 pt-3">
                <p className="text-[10px] text-gray-300"><span className={`font-semibold ${p.color}`}>Outcome: </span>{p.outcome}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Page>
  );
}
