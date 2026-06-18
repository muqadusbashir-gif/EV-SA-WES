import type { ComponentType } from "react";

// ── slide components ──────────────────────────────────────────────────────────
import TitleSlide from "./components/slides/TitleSlide";
import ProblemStatementPage from "./components/slides/ProblemStatement";
import KeyInsightsPage from "./components/slides/KeyInsights";
import SectionHeaderSlide, { type SectionHeaderProps } from "./components/slides/SectionHeaderSlide";
import MarketOverviewPage from "./components/slides/market/MarketOverview";
import ChargingInfraPage from "./components/slides/market/ChargingInfrastructure";
import SAPlayersMatrixPage from "./components/slides/competitors/SAPlayersMatrix";
import SAPlayersPage from "./components/slides/competitors/SAPlayers";
import AfricanLandscapePage from "./components/slides/competitors/AfricanLandscape";
import GlobalBenchmarksPage from "./components/slides/competitors/GlobalBenchmarks";
import StrategicPillarsPage from "./components/slides/strategy/StrategicPillars";
import CustomerSegmentsPage from "./components/slides/strategy/CustomerSegments";
import EVProductOfferingPage from "./components/slides/strategy/EVProductOffering";
import TechArchitecturePage from "./components/slides/strategy/TechArchitecture";
import FleetElectrificationPage from "./components/slides/strategy/FleetElectrification";
import CustomerRetentionPage from "./components/slides/strategy/CustomerRetention";
import RetentionOperatingModelPage from "./components/slides/strategy/RetentionOperatingModel";
import RetentionIntelligencePage from "./components/slides/strategy/RetentionIntelligence";
import RetentionRoadmapPage from "./components/slides/strategy/RetentionRoadmap";
import BusinessModelsPage from "./components/slides/opportunity/BusinessModels";
import KPIsMetricsPage from "./components/slides/opportunity/KPIsMetrics";
import SuccessMetricsPage from "./components/slides/opportunity/SuccessMetrics";
import RecommendationsPage from "./components/slides/opportunity/Recommendations";
import SourcesSlide from "./components/slides/SourcesSlide";

// ── types ─────────────────────────────────────────────────────────────────────
export interface SlideEntry {
  key: string;
  label: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Component: ComponentType<any>;
  props?: Record<string, unknown>;
}

export interface SectionDef {
  key: string;
  title: string;
  color: string;
  slides: SlideEntry[];
}

// ── section header helpers ────────────────────────────────────────────────────
const mkHeader = (props: SectionHeaderProps): Record<string, unknown> => props as Record<string, unknown>;

// ── section registry ──────────────────────────────────────────────────────────
export const sections: SectionDef[] = [
  {
    key: "overview",
    title: "Overview",
    color: "emerald",
    slides: [
      { key: "title",   label: "Title",             Component: TitleSlide },
      { key: "problem", label: "Problem statement", Component: ProblemStatementPage },
      { key: "insights",label: "Key insights",      Component: KeyInsightsPage },
    ],
  },
  {
    key: "market",
    title: "SA EV Market",
    color: "orange",
    slides: [
      {
        key: "market-intro", label: "SA EV Market",
        Component: SectionHeaderSlide,
        props: mkHeader({
          theme: "orange", sectionNumber: "02", sectionTitle: "SA EV Market",
          subtitle: "South Africa's EV market is real, growing and deeply infrastructure-constrained",
          stats: [
            { value: "~4,000", label: "EVs on SA roads (2025)" },
            { value: "389",    label: "Record monthly registrations (Mar 2026)" },
            { value: "R500bn", label: "Investment to unlock" },
            { value: "<200",   label: "Public charging points" },
          ],
        }),
      },
      { key: "market-overview", label: "Market overview",        Component: MarketOverviewPage },
      { key: "charging-infra",  label: "Charging infrastructure", Component: ChargingInfraPage },
    ],
  },
  {
    key: "competitive",
    title: "Competitive landscape",
    color: "teal",
    slides: [
      {
        key: "bench-intro", label: "Competitive landscape",
        Component: SectionHeaderSlide,
        props: mkHeader({
          theme: "teal", sectionNumber: "03", sectionTitle: "Competitive landscape",
          subtitle: "SA is a 6-player market with one DFI-backed leader and one dormant giant who could change everything overnight",
          stats: [
            { value: "6",      label: "Active SA CPOs" },
            { value: "60–80+", label: "GridCars charge points" },
            { value: "600",    label: "BP Pulse SA forecourts (latent)" },
            { value: "330K+",  label: "ChargePoint global ports" },
          ],
        }),
      },
      { key: "sa-matrix",  label: "SA players — matrix",        Component: SAPlayersMatrixPage },
      { key: "sa-players", label: "SA players — deep profiles", Component: SAPlayersPage },
      { key: "africa",     label: "African landscape",          Component: AfricanLandscapePage },
      { key: "global",     label: "Global benchmarks",          Component: GlobalBenchmarksPage },
    ],
  },
  {
    key: "strategy",
    title: "WesBank EV strategy",
    color: "violet",
    slides: [
      {
        key: "strategy-intro", label: "WesBank EV strategy",
        Component: SectionHeaderSlide,
        props: mkHeader({
          theme: "violet", sectionNumber: "04", sectionTitle: "WesBank EV strategy",
          subtitle: "Five interlocking pillars that transform WesBank from vehicle financier to SA's integrated EV mobility platform",
          stats: [
            { value: "5",      label: "Strategic pillars" },
            { value: "150%",   label: "Manufacturing tax incentive" },
            { value: "15bps",  label: "GTSY DFI discount" },
            { value: "R500bn", label: "Ecosystem opportunity" },
          ],
        }),
      },
      { key: "pillars",           label: "Strategic pillars",        Component: StrategicPillarsPage },
      { key: "customer-segments", label: "Target customer segments", Component: CustomerSegmentsPage },
      { key: "product",           label: "EV product offering",      Component: EVProductOfferingPage },
      { key: "tech-architecture", label: "Technology architecture",  Component: TechArchitecturePage },
      { key: "fleet",             label: "Fleet electrification",    Component: FleetElectrificationPage },
      { key: "retention",         label: "Customer retention",       Component: CustomerRetentionPage },
      { key: "retention-tom",     label: "Retention operating model",Component: RetentionOperatingModelPage },
      { key: "retention-intel",   label: "Retention intelligence",   Component: RetentionIntelligencePage },
      { key: "retention-roadmap", label: "Retention roadmap",        Component: RetentionRoadmapPage },
    ],
  },
  {
    key: "opportunity",
    title: "Market entry & opportunity",
    color: "amber",
    slides: [
      {
        key: "opp-intro", label: "Market entry",
        Component: SectionHeaderSlide,
        props: mkHeader({
          theme: "amber", sectionNumber: "05", sectionTitle: "Market entry & opportunity",
          subtitle: "The first-mover window is open — but closing. Hybrid CPO + white-label + fleet advisory is the path to sustainable market leadership",
          stats: [
            { value: "5–10",      label: "Anchor highway sites needed" },
            { value: "65–72%",    label: "Gross margin off-grid sites" },
            { value: "2.5–3.5yr", label: "Payback with DFI finance" },
            { value: "48 mo",     label: "Phased roadmap" },
          ],
        }),
      },
      { key: "biz-models",      label: "Business models & economics", Component: BusinessModelsPage },
      { key: "kpis-metrics",    label: "KPIs & success metrics",      Component: KPIsMetricsPage },
      { key: "success-metrics", label: "Strategy success metrics",    Component: SuccessMetricsPage },
      { key: "recommendations", label: "Recommendations & roadmap",   Component: RecommendationsPage },
    ],
  },
  {
    key: "appendix",
    title: "Appendix",
    color: "rose",
    slides: [
      { key: "sources", label: "Sources", Component: SourcesSlide },
    ],
  },
];

// ── flat slide list & helpers ─────────────────────────────────────────────────
export const flatSlides: SlideEntry[] = sections.flatMap((s) => s.slides);
export const TOTAL_SLIDES = flatSlides.length;

export const slideIndexByKey: Record<string, number> = Object.fromEntries(
  flatSlides.map((s, i) => [s.key, i])
);

export function labelFor(key: string): string {
  return flatSlides.find((s) => s.key === key)?.label ?? key;
}

export function sectionForSlide(key: string): SectionDef | undefined {
  return sections.find((sec) => sec.slides.some((sl) => sl.key === key));
}
