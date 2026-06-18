import { Page, Kicker, PageTitle, Lede, SectionLabel, themes } from "../primitives";
import { Brain, Zap, TrendingUp, Target } from "lucide-react";

const theme = themes.violet;

const clusters = [
  { name: "Prime Loyalists", desc: "Perfect payment history, high engagement, positive equity, long tenure. Highest lifetime value.", action: "Proactive upgrade offers + loyalty tier recognition + FRG cross-sell", risk: "Low", riskColor: "text-emerald-300 bg-emerald-500/10" },
  { name: "Stable Core", desc: "Consistent payments, moderate engagement. The largest cluster — predictable mid-book.", action: "Equity nudges + NPS surveys + top-up product offers when propensity high", risk: "Low", riskColor: "text-emerald-300 bg-emerald-500/10" },
  { name: "Equity-Up Opportunities", desc: "Vehicle value has surpassed outstanding balance. Prime candidates for refinance or upgrade.", action: "Immediate upgrade/refinance offer via app + follow-up retention call", risk: "Medium", riskColor: "text-amber-300 bg-amber-500/10" },
  { name: "Early Stress", desc: "One missed payment, irregular income, credit score softening. Pre-arrears warning cluster.", action: "Supportive WhatsApp nudge → self-cure prompt → payment holiday offer if no response", risk: "Medium", riskColor: "text-amber-300 bg-amber-500/10" },
  { name: "Distressed", desc: "30–90 DPD. Affordability under pressure. Relationship at risk.", action: "Specialist retention agent call → restructure offer (term extension / installment reduction)", risk: "High", riskColor: "text-orange-300 bg-orange-500/10" },
  { name: "Churn Risk", desc: "Near end of term, requesting settlement quotes, or showing competitor research signals.", action: "Pre-emptive pricing offer + 'stay and save' email + high-priority outbound retention call", risk: "High", riskColor: "text-red-300 bg-red-500/10" },
];

const triggerTypes = [
  {
    category: "Financial triggers",
    icon: Zap,
    color: "text-amber-300",
    triggers: [
      { event: "Missed or late payment", action: "WhatsApp nudge → self-cure prompt within 24hrs" },
      { event: "Irregular salary deposit", action: "Stress flag → Early Stress cluster + support offer" },
      { event: "Credit score drop > 15pts", action: "Risk alert → retention agent review" },
      { event: "Positive equity threshold crossed", action: "Auto-generate upgrade/refinance offer" },
    ],
  },
  {
    category: "Asset & contract triggers",
    icon: TrendingUp,
    color: "text-teal-300",
    triggers: [
      { event: "Vehicle value change >10% (depreciation event)", action: "RV model update + notify portfolio risk team" },
      { event: "Warranty expiry approaching", action: "Service plan upsell offer" },
      { event: "Insurance lapse detected", action: "Urgent insurance renewal prompt" },
      { event: "6 months to contract end", action: "Renewal / upgrade campaign activation" },
    ],
  },
  {
    category: "Engagement & behaviour triggers",
    icon: Target,
    color: "text-sky-300",
    triggers: [
      { event: "Digital inactivity >30 days", action: "Re-engagement push notification — equity update" },
      { event: "Settlement quote requested", action: "Immediate Churn Risk flag + outbound call within 2hrs" },
      { event: "12 months perfect payments", action: "Loyalty rate reduction notification + tier upgrade" },
      { event: "NPS detractor score submitted", action: "Priority resolution call within 48hrs" },
    ],
  },
];

const propensityModels = [
  { model: "Churn propensity", input: "Payment consistency, credit movements, digital engagement, days-to-contract-end, settlement quote requests", output: "Score 0–100 predicting voluntary exit. High score → activate aggressive save offer.", use: "Drives outbound retention call priority and pre-emptive pricing offer timing" },
  { model: "Upgrade propensity", input: "Equity position, payment history, vehicle age, income stability, digital engagement", output: "Likelihood to accept trade-in/upgrade offer. Segments into 'ready now' / '6-12 months' / 'not ready'.", use: "Activates Always Upgrade programme touchpoints and dealer upgrade pipeline" },
  { model: "Refinance responsiveness", input: "Equity, remaining term, CVM engagement history, interest rate sensitivity index", output: "Probability of refinance acceptance. Used to calibrate offer aggressiveness (rate discount depth).", use: "Sets loyalty pricing discount quantum — avoids over-discounting low-risk customers" },
  { model: "Cross-sell propensity", input: "Product holding, income level, digital activity, FRG ecosystem engagement", output: "Product-specific propensity (insurance, FNB account, maintenance plan, top-up loan).", use: "NBA engine routes cross-sell offers alongside retention communications" },
];

export default function RetentionIntelligencePage() {
  return (
    <Page theme={theme}>
      <Kicker theme={theme}>Section 4 — WesBank EV strategy</Kicker>
      <PageTitle>Retention intelligence backbone</PageTitle>
      <Lede>
        The intelligence layer transforms retention from a manual, reactive process into a smart,
        automated system. Dynamic CVM segmentation, real-time event triggers and propensity models
        feed a Next-Best-Action engine that ensures every customer gets the right intervention
        at the right moment — at scale.
      </Lede>

      <SectionLabel theme={theme}>Dynamic CVM segmentation clusters</SectionLabel>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
        {clusters.map((c) => (
          <div key={c.name} className="bg-white/[0.04] border border-white/10 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-semibold text-white">{c.name}</h3>
              <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium ${c.riskColor}`}>{c.risk} risk</span>
            </div>
            <p className="text-xs text-gray-400 mb-2">{c.desc}</p>
            <div className="border-t border-white/5 pt-2">
              <p className="text-[10px] text-violet-300"><span className="font-semibold">NBA: </span>{c.action}</p>
            </div>
          </div>
        ))}
      </div>

      <SectionLabel theme={theme}>Retention trigger taxonomy</SectionLabel>
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        {triggerTypes.map((tt) => {
          const Icon = tt.icon;
          return (
            <div key={tt.category} className="bg-white/[0.04] border border-white/10 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <Icon className={`w-4 h-4 ${tt.color}`} />
                <h3 className={`text-xs font-semibold ${tt.color}`}>{tt.category}</h3>
              </div>
              <div className="space-y-3">
                {tt.triggers.map((t, i) => (
                  <div key={i} className="border-b border-white/5 last:border-0 pb-2.5 last:pb-0">
                    <p className="text-xs font-medium text-white">{t.event}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">{t.action}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <SectionLabel theme={theme}>Propensity models powering the NBA engine</SectionLabel>
      <div className="grid md:grid-cols-2 gap-4">
        {propensityModels.map((m) => (
          <div key={m.model} className="bg-white/[0.04] border border-white/10 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Brain className="w-3.5 h-3.5 text-violet-300" />
              <h3 className="text-xs font-semibold text-violet-300">{m.model}</h3>
            </div>
            <div className="space-y-2">
              <div>
                <p className="text-[10px] text-gray-500 uppercase tracking-wide mb-0.5">Inputs</p>
                <p className="text-xs text-gray-400">{m.input}</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-500 uppercase tracking-wide mb-0.5">Output</p>
                <p className="text-xs text-gray-300">{m.output}</p>
              </div>
              <div className="pt-1 border-t border-white/5">
                <p className="text-[10px] text-violet-300"><span className="font-semibold">Applied: </span>{m.use}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Page>
  );
}
