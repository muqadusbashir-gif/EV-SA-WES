import { Page, Kicker, PageTitle, Lede, SourceRow, themes } from "./primitives";
import { Globe, Landmark, BarChart3, FileText, Zap, ShieldAlert } from "lucide-react";

interface SourceCat {
  title: string;
  icon: typeof Globe;
  sources: { name: string; url: string }[];
}

const categories: SourceCat[] = [
  {
    title: "SA EV market & charging infrastructure",
    icon: Zap,
    sources: [
      { name: "NAAMSA — SA vehicle sales statistics 2026", url: "https://www.naamsa.net" },
      { name: "EVSA — Electric Vehicle Association of South Africa", url: "https://www.evsa.co.za" },
      { name: "CHARGE SA — zero carbon charge network", url: "https://www.charge.co.za" },
      { name: "GridCars SA — charge point operator", url: "https://www.gridcars.co.za" },
      { name: "NERSA — EV charging regulatory framework", url: "https://www.nersa.org.za" },
      { name: "DBSA — R100M EV infrastructure financing", url: "https://www.dbsa.org.za" },
      { name: "National Treasury — 2025/26 Budget EV incentives", url: "https://www.treasury.gov.za" },
    ],
  },
  {
    title: "Global charging operators",
    icon: Globe,
    sources: [
      { name: "ChargePoint FY2024 annual results", url: "https://www.chargepoint.com" },
      { name: "EVgo FY2024 annual results", url: "https://www.evgo.com" },
      { name: "BP Pulse — global EV charging strategy", url: "https://www.bp.com/bppulse" },
      { name: "Shell Recharge — global network", url: "https://www.shell.com/recharge" },
      { name: "IONITY — European HPC network", url: "https://www.ionity.eu" },
      { name: "ABB E-mobility — Terra charger series", url: "https://www.abb.com/e-mobility" },
    ],
  },
  {
    title: "African EV landscape",
    icon: Landmark,
    sources: [
      { name: "Ampersand — battery swap (Kenya, $18M+)", url: "https://www.ampersand.solar" },
      { name: "SPIRO / Qoray — e-motorcycle operator ($30M)", url: "https://www.spiro.com" },
      { name: "BasiGo — electric bus operator (Kenya)", url: "https://www.basigo.africa" },
      { name: "Roam Electric — EV motorcycles ($24M Series A)", url: "https://www.roamelectric.com" },
    ],
  },
  {
    title: "WesBank EV strategy & product",
    icon: BarChart3,
    sources: [
      { name: "FNB eBucks rewards programme documentation", url: "https://www.fnb.co.za/ebucks" },
      { name: "DTIC APDP Phase 2 EV incentive framework", url: "https://www.thedtic.gov.za" },
      { name: "Just Energy Transition (JET) Investment Plan", url: "https://www.presidency.gov.za/jet" },
      { name: "IDC — Industrial Development Corporation EV financing", url: "https://www.idc.co.za" },
    ],
  },
  {
    title: "Policy & regulation",
    icon: FileText,
    sources: [
      { name: "Section 12B — accelerated depreciation for green assets", url: "https://www.sars.gov.za" },
      { name: "NERSA — net metering regulations (updated 2023–24)", url: "https://www.nersa.org.za" },
      { name: "SA National EV strategy — DTIC consultation", url: "https://www.thedtic.gov.za" },
      { name: "IFC — international EV infrastructure financing precedents", url: "https://www.ifc.org" },
    ],
  },
];

let counter = 0;

export default function SourcesSlide() {
  counter = 0;
  const total = categories.reduce((n, c) => n + c.sources.length, 0);
  return (
    <Page theme={themes.rose}>
      <Kicker theme={themes.rose}>Appendix · Sources &amp; methodology</Kicker>
      <PageTitle>Sources &amp; methodology</PageTitle>
      <Lede>
        {total} primary and secondary sources compiled via desk research, operator reports, regulator
        publications and press in May–June 2026. Financial figures are as reported unless independently
        validated. SA market projections sourced from NAAMSA and EVSA. All links were live at time of compilation.
      </Lede>

      <div className="grid md:grid-cols-2 gap-5">
        {categories.map((cat) => {
          const Icon = cat.icon;
          return (
            <div key={cat.title} className="bg-white/[0.04] border border-white/10 rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-rose-500/15 text-rose-300">
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <h3 className="text-sm font-semibold tracking-tight">{cat.title}</h3>
              </div>
              <div className="divide-y divide-white/5">
                {cat.sources.map((s) => {
                  counter += 1;
                  return <SourceRow key={s.url} n={counter} name={s.name} url={s.url} />;
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid md:grid-cols-3 gap-4 mt-6">
        <div className="bg-white/[0.04] border border-white/10 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <BarChart3 className="w-3.5 h-3.5 text-rose-300" />
            <h4 className="text-xs font-semibold">Methodology</h4>
          </div>
          <p className="text-[11px] text-gray-400">
            Desk research across operator results, regulator publications, DFI press releases,
            industry bodies (NAAMSA, EVSA) and financial press. Competitor financials are
            company-reported unless otherwise noted.
          </p>
        </div>
        <div className="bg-white/[0.04] border border-white/10 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <FileText className="w-3.5 h-3.5 text-rose-300" />
            <h4 className="text-xs font-semibold">Analysis window</h4>
          </div>
          <p className="text-[11px] text-gray-400">
            Compiled May–June 2026 drawing on 2024–2026 market data. EV sales projections are
            NAAMSA estimates. Site economics benchmarked against CHARGE SA (May 2026) and IONITY
            Europe published tariffs. Should be re-validated before external publication.
          </p>
        </div>
        <div className="bg-white/[0.04] border border-white/10 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <ShieldAlert className="w-3.5 h-3.5 text-rose-300" />
            <h4 className="text-xs font-semibold">Disclaimer</h4>
          </div>
          <p className="text-[11px] text-gray-400">
            Prepared for WesBank internal strategic use by L&amp;G Consultancy. No material
            non-public information was used. Financial projections are indicative estimates based
            on public benchmarks and should not be relied upon for investment decisions without
            independent verification.
          </p>
        </div>
      </div>
    </Page>
  );
}
