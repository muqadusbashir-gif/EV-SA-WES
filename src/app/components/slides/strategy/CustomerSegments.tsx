import { Page, Kicker, PageTitle, Lede, SectionLabel, themes } from "../primitives";
import { User, Briefcase, Factory, Smartphone } from "lucide-react";

const theme = themes.violet;

const segments = [
  {
    icon: User,
    id: "A",
    title: "Retail consumers",
    color: "text-violet-300",
    bg: "bg-violet-500/15",
    border: "border-violet-400/30",
    sub: [
      {
        name: "Premium early adopters",
        profile: "High-income professionals · Existing luxury vehicle owners · Tech-forward consumers",
        size: "~5–8% of new car buyers",
        needs: ["Premium EV financing with residual value guarantees", "Home charging installation + solar finance", "Concierge charging services", "Battery assurance product"],
        why: "First movers. Highest margin. Brand-building. OEM partnership anchor. Low credit risk.",
      },
      {
        name: "Middle-income urban professionals",
        profile: "Cost-conscious commuters · Urban professionals · Lower running cost focus",
        size: "~15–25% of new car buyers (2027E)",
        needs: ["Affordable EV financing with green incentives", "Battery performance guarantees", "EV subscription or balloon structures", "Charging access confidence"],
        why: "Volume market. Will dominate EV growth 2027–2030. Critical for scale. Driven by TCO savings story.",
      },
    ],
  },
  {
    icon: Briefcase,
    id: "B",
    title: "SME fleets",
    color: "text-amber-300",
    bg: "bg-amber-500/15",
    border: "border-amber-400/30",
    sub: [
      {
        name: "Delivery, security, sales & last-mile logistics",
        profile: "Owner-managed businesses · 5–100 vehicle fleets · Predictable routes",
        size: "~50,000 commercial vehicles eligible",
        needs: ["Fleet electrification consulting + TCO analysis", "Depot charging infrastructure finance", "Flexible fleet finance structures", "Carbon reporting for SME ESG requirements"],
        why: "Predictable routes remove range anxiety. Clear fuel cost ROI. Creditworthy. Repeat financing relationship.",
      },
    ],
  },
  {
    icon: Factory,
    id: "C",
    title: "Enterprise fleets",
    color: "text-teal-300",
    bg: "bg-teal-500/15",
    border: "border-teal-400/30",
    sub: [
      {
        name: "Corporates, mining, logistics, government",
        profile: "ESG mandates · Large fleet sizes · Board-level decarbonisation commitments",
        size: "~20,000+ vehicles · Largest individual deals",
        needs: ["Fleet transition strategy & phased migration roadmap", "Charging depot capex finance", "Carbon credit tracking & ESG reporting", "Energy optimisation (V2G, smart charging)"],
        why: "Largest single transaction sizes. ESG mandates create urgency. High repeat value. Carbon credit revenue share opportunity.",
      },
    ],
  },
  {
    icon: Smartphone,
    id: "D",
    title: "Mobility platforms",
    color: "text-sky-300",
    bg: "bg-sky-500/15",
    border: "border-sky-400/30",
    sub: [
      {
        name: "Ride-hailing, car-sharing, subscription operators",
        profile: "High-utilisation fleets · Platform-operated · Usage-based economics",
        size: "Growing — Uber, inDrive, subscription startups",
        needs: ["Usage-based financing structures", "Flexible fleet leasing with monthly reset", "Fleet telematics integration", "Bulk charging infrastructure access"],
        why: "High vehicle utilisation = maximum EV fuel cost saving. Platform operators are sophisticated buyers. Scale grows with EV adoption.",
      },
    ],
  },
];

const priorityMatrix = [
  { segment: "Premium early adopters", priority: "Phase 1", revenue: "High margin, lower volume", urgency: "Now" },
  { segment: "Enterprise fleets", priority: "Phase 1", revenue: "Very high value, ESG-driven", urgency: "Now" },
  { segment: "SME fleets", priority: "Phase 1–2", revenue: "High volume, recurring", urgency: "6–12 months" },
  { segment: "Middle-income consumers", priority: "Phase 2", revenue: "Highest volume (2027+)", urgency: "12–24 months" },
  { segment: "Mobility platforms", priority: "Phase 2–3", revenue: "Platform-scale recurring", urgency: "18–36 months" },
];

export default function CustomerSegmentsPage() {
  return (
    <Page theme={theme}>
      <Kicker theme={theme}>Section 4 — WesBank EV strategy</Kicker>
      <PageTitle>Target customer segments</PageTitle>
      <Lede>
        Four distinct segments each require a differentiated value proposition. Premium early
        adopters and enterprise fleets are the Phase 1 targets — both are creditworthy, high-margin
        and immediately available. Middle-income consumers are the volume prize from 2027 onwards.
      </Lede>

      <div className="space-y-5 mb-8">
        {segments.map((seg) => {
          const Icon = seg.icon;
          return (
            <div key={seg.id} className={`bg-white/[0.04] border rounded-2xl p-5 ${seg.border}`}>
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${seg.bg}`}>
                  <Icon className={`w-4 h-4 ${seg.color}`} />
                </div>
                <div>
                  <span className={`text-[10px] font-bold uppercase ${seg.color}`}>Segment {seg.id}</span>
                  <h3 className="text-sm font-semibold text-white">{seg.title}</h3>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {seg.sub.map((sub) => (
                  <div key={sub.name} className="bg-white/[0.03] rounded-xl p-4">
                    <h4 className={`text-xs font-semibold ${seg.color} mb-1`}>{sub.name}</h4>
                    <p className="text-[10px] text-gray-500 mb-3">{sub.profile}</p>
                    <p className="text-[10px] text-gray-500 mb-2">Est. size: {sub.size}</p>
                    <div className="mb-3">
                      <p className="text-[10px] text-gray-500 uppercase tracking-wide mb-1.5">Key needs</p>
                      <ul className="space-y-1">
                        {sub.needs.map((n, i) => (
                          <li key={i} className="flex gap-2 text-xs text-gray-400">
                            <span className={`${seg.color} shrink-0`}>▸</span>
                            <span>{n}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="border-t border-white/5 pt-2.5">
                      <p className="text-[10px] text-gray-300"><span className={`font-semibold ${seg.color}`}>Why WesBank:</span> {sub.why}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <SectionLabel theme={theme}>Segment prioritisation &amp; phasing</SectionLabel>
      <div className="overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-white/10 bg-white/[0.02]">
              <th className="text-left px-4 py-3 text-gray-400 font-medium">Segment</th>
              <th className="text-center px-4 py-3 text-gray-400 font-medium">Priority phase</th>
              <th className="text-left px-4 py-3 text-gray-400 font-medium">Revenue profile</th>
              <th className="text-center px-4 py-3 text-gray-400 font-medium">Entry timing</th>
            </tr>
          </thead>
          <tbody>
            {priorityMatrix.map((row, i) => (
              <tr key={row.segment} className={i % 2 === 0 ? "bg-white/[0.02]" : ""}>
                <td className="px-4 py-3 font-medium text-white">{row.segment}</td>
                <td className="px-4 py-3 text-center">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                    row.priority === "Phase 1" ? "bg-emerald-500/10 text-emerald-300" :
                    row.priority === "Phase 1–2" ? "bg-amber-500/10 text-amber-300" :
                    "bg-sky-500/10 text-sky-300"
                  }`}>{row.priority}</span>
                </td>
                <td className="px-4 py-3 text-gray-400">{row.revenue}</td>
                <td className="px-4 py-3 text-center text-gray-300">{row.urgency}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Page>
  );
}
