import { Page, Kicker, PageTitle, Lede, SectionLabel, themes } from "../primitives";
import { CheckCircle, TrendingUp, BarChart3, Target } from "lucide-react";

const theme = themes.violet;

const phases = [
  {
    phase: "Phase 1",
    period: "0–3 months",
    title: "Foundation & quick wins",
    color: "text-emerald-300",
    border: "border-emerald-400/30",
    bg: "bg-emerald-500/10",
    initiatives: [
      "Basic retention segmentation — loyal, at-risk, near-end-of-term manual model",
      "90-day digital welcome journey launched (app welcome, WhatsApp payment education)",
      "Separate retention vs. collections roles — retention-centric call scripts introduced",
      "WhatsApp payment reminders + app push alerts for upcoming payments",
      "Self-service settlement quote tool in mobile app",
      "Early warning: manual process for missed payments → supportive outreach",
    ],
    deliverables: ["Reduced first-payment defaults", "Increased app adoption for new customers", "Lower early churn rate baseline established"],
  },
  {
    phase: "Phase 2",
    period: "3–6 months",
    title: "Intelligence layer build",
    color: "text-amber-300",
    border: "border-amber-400/30",
    bg: "bg-amber-500/10",
    initiatives: [
      "CVM decision engine v1: churn propensity + upgrade propensity models deployed",
      "Trigger automation: positive equity → auto-refinance/upgrade offer; inactivity → re-engagement",
      "Loyalty pricing framework v1: interest rebate for 12-month perfect payment customers",
      "Save desk formalised: defined playbooks per delinquency stage, save rate KPI introduced",
      "In-app vehicle equity dashboard — live LTV tracking for all active customers",
      "Refinance eligibility indicator in portal",
    ],
    deliverables: ["Measurable retention rate improvement", "First successful equity-based upgrade conversions", "Mid-stage delinquency reduction from timely interventions"],
  },
  {
    phase: "Phase 3",
    period: "6–9 months",
    title: "Optimisation & cross-sell",
    color: "text-violet-300",
    border: "border-violet-400/30",
    bg: "bg-violet-500/10",
    initiatives: [
      "Always Upgrade programme: dealer partnerships activated for pilot trade-in conversions",
      "Behavioural credit scoring v2: payment behaviour + engagement data integrated",
      "Real-time decisioning: trigger → offer generation and delivery within seconds",
      "Ecosystem cross-sell: insurance + FNB products bundled into retention offers",
      "Cross-product propensity models live: insurance, top-up loan, FNB account",
      "First wave of loyalty tier customers (Gold) recognised and activated",
    ],
    deliverables: ["Significant uptick in repeat financing rate", "First wave of trade-ins through Always Upgrade", "Model accuracy improvement measured vs. actual outcomes"],
  },
  {
    phase: "Phase 4",
    period: "9–12 months",
    title: "Full orchestration",
    color: "text-sky-300",
    border: "border-sky-400/30",
    bg: "bg-sky-500/10",
    initiatives: [
      "AI-driven NBA at full capacity: real-time personalised offers + dynamic loyalty pricing",
      "Closed-loop lifecycle: every active customer on an active strategy (no unmanaged segment)",
      "Digital-first: majority of retention interactions automated; telephony for high-value exceptions only",
      "Dealer ecosystem fully integrated: dealership systems receive upgrade-ready customer signals",
      "Platinum tier launched: multi-cycle customers with dedicated service and pricing benefits",
      "Full retention scorecard live at Exco/Board level",
    ],
    deliverables: ["Net retention rate climbing — fewer maturing loans lost", "High digital self-service utilisation (target 70%+)", "Robust repeat-business pipeline through partner channels"],
  },
];

const metrics = [
  { name: "Net retention rate", desc: "% of customers retained or re-financed after loan maturity", target: "Primary board KPI" },
  { name: "Repeat financing rate", desc: "% of customers who take a new WesBank finance after settling", target: "Tracks 'always upgrade' conversion" },
  { name: "Churn rate (voluntary & involuntary)", desc: "% of customers who attrite — segmented by type", target: "Should decline with proactive intervention" },
  { name: "Portfolio lifetime value uplift", desc: "Modelled CLV of portfolio tracked over time", target: "Demonstrates deeper + longer relationships" },
  { name: "Digital engagement index", desc: "App logins, self-service transactions, digital campaign responses", target: "Higher engagement = higher retention" },
  { name: "At-risk save rate", desc: "% of Early Stress / Distressed customers successfully retained", target: "Goal: shrink at-risk pool + raise save rate" },
  { name: "Time-to-intervention", desc: "Average time from risk trigger event to first customer outreach", target: "< 24 hours for financial triggers" },
  { name: "Cross-sell penetration", desc: "Products per retained customer (insurance, FNB, maintenance)", target: "2.5+ products per EV customer target" },
  { name: "NPS / customer satisfaction", desc: "NPS among existing customers — advocacy and loyalty signal", target: "Target NPS > 65 (vs industry ~40)" },
  { name: "Cost-to-serve per customer", desc: "Average servicing cost — should decline as digital scales", target: "Lower cost through digital-first model" },
];

export default function RetentionRoadmapPage() {
  return (
    <Page theme={theme}>
      <Kicker theme={theme}>Section 4 — WesBank EV strategy</Kicker>
      <PageTitle>Retention 12-month roadmap &amp; metrics</PageTitle>
      <Lede>
        A phased 12-month roadmap builds from quick wins to a fully AI-orchestrated retention
        system. Phase 1 stops preventable churn; Phase 4 makes WesBank the natural choice for
        every customer's next vehicle. Each phase has measurable deliverables tied to the
        retention scorecard reviewed at Exco and Board level.
      </Lede>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {phases.map((p) => (
          <div key={p.phase} className={`bg-white/[0.04] border rounded-2xl p-5 flex flex-col ${p.border}`}>
            <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full ${p.bg} mb-3 self-start`}>
              <span className={`text-[10px] font-bold ${p.color}`}>{p.phase}</span>
              <span className="text-[9px] text-gray-500">{p.period}</span>
            </div>
            <h3 className={`text-sm font-semibold mb-3 ${p.color}`}>{p.title}</h3>
            <ul className="space-y-2 flex-1 mb-4">
              {p.initiatives.map((item, i) => (
                <li key={i} className="flex gap-2 text-xs text-gray-400">
                  <span className={`${p.color} shrink-0 mt-0.5 text-[10px]`}>▸</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="border-t border-white/5 pt-3">
              <p className="text-[10px] text-gray-500 mb-1.5 uppercase tracking-wide">Key deliverables</p>
              {p.deliverables.map((d, i) => (
                <div key={i} className="flex gap-1.5 text-[10px] text-gray-300 mb-1">
                  <CheckCircle className={`w-3 h-3 ${p.color} shrink-0 mt-0.5`} />
                  <span>{d}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <SectionLabel theme={theme}>Retention scorecard — 10 success metrics</SectionLabel>
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {metrics.map((m, i) => (
          <div key={m.name} className="bg-white/[0.04] border border-white/10 rounded-xl p-4">
            <div className="flex items-start gap-2 mb-1.5">
              <span className="text-[9px] font-bold text-violet-400 mt-0.5">{i + 1}</span>
              <p className="text-xs font-semibold text-violet-300">{m.name}</p>
            </div>
            <p className="text-xs text-gray-400 mb-2">{m.desc}</p>
            <p className="text-[10px] text-gray-300 border-t border-white/5 pt-1.5">{m.target}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-violet-500/10 border border-violet-400/20 rounded-2xl p-5">
        <div className="flex items-start gap-3">
          <Target className="w-5 h-5 text-violet-300 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-violet-300 mb-1.5">The outcome: customers who stay, buy more and advocate</p>
            <p className="text-xs text-gray-300">By year-end, WesBank operates a fully closed-loop retention system where every customer — from day one to contract maturity — is managed under an active retention strategy. The result: fewer customers lost, more repeat financing cycles, deeper FRG cross-sell penetration, and a customer base that views WesBank as their lifelong mobility finance partner rather than a transactional lender.</p>
          </div>
        </div>
      </div>
    </Page>
  );
}
