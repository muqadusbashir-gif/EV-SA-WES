import { Page, Kicker, PageTitle, Lede, SectionLabel, themes } from "../primitives";
import { Brain, Smartphone, Phone, BarChart3, Database, Handshake } from "lucide-react";

const theme = themes.violet;

const teams = [
  {
    id: "A",
    icon: Brain,
    title: "CVM & Retention Intelligence Hub",
    tagline: "Central brain — strategy & analytics",
    color: "text-violet-300",
    bg: "bg-violet-500/15",
    responsibilities: [
      "Customer segmentation and lifecycle cluster design",
      "Retention trigger definition and playbook ownership",
      "Propensity modelling (churn, upgrade, refinance)",
      "Next-Best-Action engine and offer library orchestration",
      "Enterprise-wide customer lifecycle dashboard",
    ],
    kpi: "Portfolio LTV uplift · churn rate trend",
  },
  {
    id: "B",
    icon: Smartphone,
    title: "Digital Retention & Engagement",
    tagline: "Digital channels — scale retention",
    color: "text-sky-300",
    bg: "bg-sky-500/15",
    responsibilities: [
      "App & web portal — self-service retention journeys",
      "WhatsApp, push notification and email orchestration",
      "Vehicle equity dashboard and refinance eligibility tools",
      "Automated CVM trigger delivery into digital channels",
      "Digital engagement measurement and A/B testing",
    ],
    kpi: "Digital engagement index · self-service rate",
  },
  {
    id: "C",
    icon: Phone,
    title: "Telephony Retention Unit",
    tagline: "Human touch — high-value cases",
    color: "text-pink-300",
    bg: "bg-pink-500/15",
    responsibilities: [
      "Proactive outbound retention calls (risk triggers, pre-renewal)",
      "Inbound retention handling for cancellation requests",
      "Affordability counselling and restructure specialist",
      "Concierge service for fleet and premium clients",
      "Save desk playbooks — distinct from collections KPIs",
    ],
    kpi: "Save rate · retention call conversion",
  },
  {
    id: "D",
    icon: BarChart3,
    title: "Credit Risk & Pricing Strategy",
    tagline: "Financial architecture for retention",
    color: "text-amber-300",
    bg: "bg-amber-500/15",
    responsibilities: [
      "Behavioural credit scorecards (payment trends + engagement)",
      "Loyalty-based pricing rules design and governance",
      "Pre-approved retention and refinance offer management",
      "GFV (Guaranteed Future Value) product structuring",
      "ROC / margin impact modelling on retention offers",
    ],
    kpi: "Offer acceptance rate · margin neutrality on loyalty pricing",
  },
  {
    id: "E",
    icon: Database,
    title: "Data & Trigger Engine",
    tagline: "Real-time infrastructure backbone",
    color: "text-teal-300",
    bg: "bg-teal-500/15",
    responsibilities: [
      "Real-time data ingestion: bank transactions, bureau updates, telematics",
      "Trigger event detection and CVM engine integration",
      "API management linking retention engine to all channels",
      "Data quality, governance and POPIA compliance",
      "NBA delivery infrastructure and channel routing",
    ],
    kpi: "Time-to-intervention · trigger delivery latency",
  },
  {
    id: "F",
    icon: Handshake,
    title: "Dealer & Ecosystem Partnerships",
    tagline: "External retention — partner alignment",
    color: "text-emerald-300",
    bg: "bg-emerald-500/15",
    responsibilities: [
      "Trade-in and upgrade programme management with dealers",
      "OEM loyalty offer coordination and joint campaigns",
      "Dealer system integration: upgrade-ready customer signals",
      "FRG cross-product referral programme (FNB, Rand Merchant)",
      "Partner incentive design: commissions for WesBank repeat finance",
    ],
    kpi: "Repeat financing rate · dealer upgrade conversions",
  },
];

const flowSteps = [
  { from: "Hub (A)", action: "Segmentation + NBA engine", to: "Digital (B) + Telephony (C)" },
  { from: "Data Engine (E)", action: "Real-time triggers", to: "Hub (A)" },
  { from: "Credit Risk (D)", action: "Pre-approved offers + pricing rules", to: "All channels" },
  { from: "Partnerships (F)", action: "Dealer upgrade signals", to: "Hub (A) + Telephony (C)" },
];

export default function RetentionOperatingModelPage() {
  return (
    <Page theme={theme}>
      <Kicker theme={theme}>Section 4 — WesBank EV strategy</Kicker>
      <PageTitle>Retention target operating model</PageTitle>
      <Lede>
        A "CVM + Retention Hub" structure centralises intelligence and coordinates execution
        across six specialist teams. The Hub is the strategy and analytics core; all other teams
        execute through digital channels, human outreach, credit policy, data infrastructure or
        partner networks — each aligned to one retention mandate.
      </Lede>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {teams.map((t) => {
          const Icon = t.icon;
          return (
            <div key={t.id} className="bg-white/[0.04] border border-white/10 rounded-2xl p-5 flex flex-col">
              <div className="flex items-start gap-3 mb-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${t.bg}`}>
                  <Icon className={`w-4 h-4 ${t.color}`} />
                </div>
                <div>
                  <span className={`text-[9px] font-bold uppercase ${t.color}`}>Team {t.id}</span>
                  <h3 className="text-xs font-semibold text-white">{t.title}</h3>
                  <p className={`text-[10px] ${t.color}`}>{t.tagline}</p>
                </div>
              </div>
              <ul className="space-y-1.5 flex-1 mb-3">
                {t.responsibilities.map((r, i) => (
                  <li key={i} className="flex gap-2 text-xs text-gray-400">
                    <span className={`${t.color} shrink-0 mt-0.5 text-[10px]`}>▸</span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
              <div className="border-t border-white/5 pt-2.5">
                <p className="text-[10px] text-gray-500"><span className={`font-semibold ${t.color}`}>Primary KPI: </span>{t.kpi}</p>
              </div>
            </div>
          );
        })}
      </div>

      <SectionLabel theme={theme}>How the TOM works — information flow</SectionLabel>
      <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-5 mb-6">
        <div className="space-y-3">
          {flowSteps.map((s, i) => (
            <div key={i} className="flex items-center gap-3 text-xs">
              <span className="px-2 py-1 bg-violet-500/15 text-violet-300 rounded-lg font-medium shrink-0 text-[10px] min-w-[120px] text-center">{s.from}</span>
              <span className="text-gray-500 shrink-0">→</span>
              <span className="flex-1 text-gray-400 italic">{s.action}</span>
              <span className="text-gray-500 shrink-0">→</span>
              <span className="px-2 py-1 bg-white/5 text-gray-300 rounded-lg font-medium shrink-0 text-[10px] min-w-[140px] text-center">{s.to}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {[
          { title: "Breaking silos", body: "Marketing, risk, service and partner management are unified under a single retention mandate — not competing for the same customer touchpoints.", color: "text-violet-300" },
          { title: "Digital scales, human personalises", body: "The majority of retention interactions are automated via digital. Telephony is reserved for exceptions — complex cases, high-value clients, near-churn risk.", color: "text-sky-300" },
          { title: "Retention = repeat sales", body: "Team F ensures external partners (dealers, OEMs) are strategically aligned — so dealerships actively encourage existing WesBank customers back into WesBank financing.", color: "text-emerald-300" },
        ].map((card) => (
          <div key={card.title} className="bg-white/[0.04] border border-white/10 rounded-xl p-5">
            <h4 className={`text-xs font-semibold mb-2 ${card.color}`}>{card.title}</h4>
            <p className="text-xs text-gray-400">{card.body}</p>
          </div>
        ))}
      </div>
    </Page>
  );
}
