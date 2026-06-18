import type { LucideIcon } from "lucide-react";
import { ExternalLink } from "lucide-react";

/* ---------- shared types ---------- */

export type Tone = "validated" | "client" | "company";

export interface Metric {
  metric: string;
  detail: string;
  source: string;
  year: string;
  tone: Tone;
}

export const toneStyles: Record<Tone, { label: string; cls: string }> = {
  validated: {
    label: "Independently validated",
    cls: "bg-emerald-500/15 text-emerald-300 border border-emerald-400/20",
  },
  client: {
    label: "Client-reported",
    cls: "bg-sky-500/15 text-sky-300 border border-sky-400/20",
  },
  company: {
    label: "Company-reported",
    cls: "bg-white/[0.06] text-gray-400 border border-white/10",
  },
};

export interface Theme {
  kicker: string;
  chip: string;
  glow: string;
  hero: string;
  metric: string;
  border: string;
  icon: string;
}

export const themes = {
  red: {
    kicker: "text-red-300",
    chip: "bg-red-500/10 text-red-200 border border-red-400/20",
    glow: "bg-red-600/15",
    hero: "bg-gradient-to-br from-red-700 via-red-900 to-slate-950",
    metric: "text-red-300",
    border: "border-red-400/30",
    icon: "bg-red-500/15 text-red-300",
  },
  amber: {
    kicker: "text-amber-300",
    chip: "bg-amber-500/10 text-amber-200 border border-amber-400/20",
    glow: "bg-amber-600/15",
    hero: "bg-gradient-to-br from-amber-700 via-amber-950 to-slate-950",
    metric: "text-amber-300",
    border: "border-amber-400/30",
    icon: "bg-amber-500/15 text-amber-300",
  },
  sky: {
    kicker: "text-sky-300",
    chip: "bg-sky-500/10 text-sky-200 border border-sky-400/20",
    glow: "bg-sky-600/15",
    hero: "bg-gradient-to-br from-sky-700 via-sky-950 to-slate-950",
    metric: "text-sky-300",
    border: "border-sky-400/30",
    icon: "bg-sky-500/15 text-sky-300",
  },
  teal: {
    kicker: "text-teal-300",
    chip: "bg-teal-500/10 text-teal-200 border border-teal-400/20",
    glow: "bg-teal-600/15",
    hero: "bg-gradient-to-br from-teal-700 via-teal-950 to-slate-950",
    metric: "text-teal-300",
    border: "border-teal-400/30",
    icon: "bg-teal-500/15 text-teal-300",
  },
  emerald: {
    kicker: "text-emerald-300",
    chip: "bg-emerald-500/10 text-emerald-200 border border-emerald-400/20",
    glow: "bg-emerald-600/15",
    hero: "bg-gradient-to-br from-emerald-700 via-emerald-950 to-slate-950",
    metric: "text-emerald-300",
    border: "border-emerald-400/30",
    icon: "bg-emerald-500/15 text-emerald-300",
  },
  violet: {
    kicker: "text-violet-300",
    chip: "bg-violet-500/10 text-violet-200 border border-violet-400/20",
    glow: "bg-violet-600/15",
    hero: "bg-gradient-to-br from-violet-700 via-violet-950 to-slate-950",
    metric: "text-violet-300",
    border: "border-violet-400/30",
    icon: "bg-violet-500/15 text-violet-300",
  },
  rose: {
    kicker: "text-rose-300",
    chip: "bg-rose-500/10 text-rose-200 border border-rose-400/20",
    glow: "bg-rose-600/15",
    hero: "bg-gradient-to-br from-rose-700 via-rose-950 to-slate-950",
    metric: "text-rose-300",
    border: "border-rose-400/30",
    icon: "bg-rose-500/15 text-rose-300",
  },
  indigo: {
    kicker: "text-indigo-300",
    chip: "bg-indigo-500/10 text-indigo-200 border border-indigo-400/20",
    glow: "bg-indigo-600/15",
    hero: "bg-gradient-to-br from-indigo-700 via-indigo-950 to-slate-950",
    metric: "text-indigo-300",
    border: "border-indigo-400/30",
    icon: "bg-indigo-500/15 text-indigo-300",
  },
  orange: {
    kicker: "text-orange-300",
    chip: "bg-orange-500/10 text-orange-200 border border-orange-400/20",
    glow: "bg-orange-600/15",
    hero: "bg-gradient-to-br from-orange-700 via-orange-950 to-slate-950",
    metric: "text-orange-300",
    border: "border-orange-400/30",
    icon: "bg-orange-500/15 text-orange-300",
  },
  cyan: {
    kicker: "text-cyan-300",
    chip: "bg-cyan-500/10 text-cyan-200 border border-cyan-400/20",
    glow: "bg-cyan-600/15",
    hero: "bg-gradient-to-br from-cyan-700 via-cyan-950 to-slate-950",
    metric: "text-cyan-300",
    border: "border-cyan-400/30",
    icon: "bg-cyan-500/15 text-cyan-300",
  },
  lime: {
    kicker: "text-lime-300",
    chip: "bg-lime-500/10 text-lime-200 border border-lime-400/20",
    glow: "bg-lime-600/15",
    hero: "bg-gradient-to-br from-lime-700 via-lime-950 to-slate-950",
    metric: "text-lime-300",
    border: "border-lime-400/30",
    icon: "bg-lime-500/15 text-lime-300",
  },
  fuchsia: {
    kicker: "text-fuchsia-300",
    chip: "bg-fuchsia-500/10 text-fuchsia-200 border border-fuchsia-400/20",
    glow: "bg-fuchsia-600/15",
    hero: "bg-gradient-to-br from-fuchsia-700 via-fuchsia-950 to-slate-950",
    metric: "text-fuchsia-300",
    border: "border-fuchsia-400/30",
    icon: "bg-fuchsia-500/15 text-fuchsia-300",
  },
} satisfies Record<string, Theme>;

export type ThemeKey = keyof typeof themes;

/* ---------- page scaffold ---------- */

export function Page({ theme, children }: { theme: Theme; children: React.ReactNode }) {
  return (
    <div className="min-h-full bg-slate-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
      <div className={`absolute -top-40 -right-40 w-[480px] h-[480px] rounded-full blur-3xl ${theme.glow}`} />
      <div className="relative max-w-6xl mx-auto px-6 sm:px-10 py-10 sm:py-14">
        {children}
      </div>
    </div>
  );
}

export function Kicker({ theme, children }: { theme: Theme; children: React.ReactNode }) {
  return (
    <p className={`text-[11px] tracking-widest uppercase font-semibold mb-2 ${theme.kicker}`}>
      {children}
    </p>
  );
}

export function PageTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">{children}</h2>;
}

export function Lede({ children }: { children: React.ReactNode }) {
  return <p className="text-sm text-gray-400 max-w-3xl mb-8">{children}</p>;
}

/* ---------- metric card ---------- */

export function MetricCard({ m, theme }: { m: Metric; theme: Theme }) {
  const tone = toneStyles[m.tone];
  return (
    <div className="bg-white/[0.04] border border-white/10 rounded-xl p-4 flex flex-col">
      <div className={`text-xl font-bold tracking-tight ${theme.metric}`}>{m.metric}</div>
      <p className="text-xs text-gray-400 mt-1.5 flex-1">{m.detail}</p>
      <div className="flex items-center justify-between gap-2 mt-3 pt-3 border-t border-white/5">
        <span className="text-[10px] text-gray-500 truncate">
          {m.source} · {m.year}
        </span>
        <span className={`text-[9px] px-1.5 py-0.5 rounded-full whitespace-nowrap ${tone.cls}`}>
          {tone.label}
        </span>
      </div>
    </div>
  );
}

/* ---------- stat hero ---------- */

export interface HeroStat {
  value: string;
  label: string;
  note?: string;
}

export function StatHero({
  theme,
  kicker,
  title,
  oneLiner,
  meta,
  stats,
}: {
  theme: Theme;
  kicker: string;
  title: string;
  oneLiner: string;
  meta: string[];
  stats: HeroStat[];
}) {
  return (
    <div className={`rounded-2xl p-6 sm:p-8 mb-8 ${theme.hero}`}>
      <div className="flex flex-wrap gap-2 mb-4">
        <span className={`text-[10px] px-2 py-1 rounded-full ${theme.chip}`}>{kicker}</span>
      </div>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">{title}</h2>
      <p className="text-sm text-white/75 mt-2 max-w-3xl">{oneLiner}</p>
      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-[11px] text-white/50">
        {meta.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
        {stats.map((s) => (
          <div key={s.label} className="bg-black/25 rounded-xl p-3.5">
            <div className="text-lg font-bold tracking-tight">{s.value}</div>
            <div className="text-[10px] text-white/60 mt-0.5">{s.label}</div>
            {s.note && <div className="text-[9px] text-white/40 mt-1">{s.note}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- generic card ---------- */

export function Card({
  title,
  icon: Icon,
  theme,
  children,
  className = "",
}: {
  title: string;
  icon?: LucideIcon;
  theme: Theme;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`bg-white/[0.04] border border-white/10 rounded-xl p-5 ${className}`}>
      <div className="flex items-center gap-2.5 mb-3">
        {Icon && (
          <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${theme.icon}`}>
            <Icon className="w-3.5 h-3.5" />
          </div>
        )}
        <h3 className="text-sm font-semibold tracking-tight">{title}</h3>
      </div>
      {children}
    </div>
  );
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((it, i) => (
        <li key={i} className="text-xs text-gray-400 flex gap-2">
          <span className="text-gray-600 mt-0.5">▸</span>
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

export function SectionLabel({ theme, children }: { theme: Theme; children: React.ReactNode }) {
  return (
    <h3 className={`text-[11px] tracking-widest uppercase font-semibold mb-3 mt-10 ${theme.kicker}`}>
      {children}
    </h3>
  );
}

export function LessonCard({ n, title, body, theme }: { n: number; title: string; body: string; theme: Theme }) {
  return (
    <div className={`bg-white/[0.04] border rounded-xl p-5 ${theme.border}`}>
      <div className="flex items-center gap-2.5 mb-2">
        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold ${theme.icon}`}>
          {n}
        </div>
        <h4 className="text-sm font-semibold">{title}</h4>
      </div>
      <p className="text-xs text-gray-400">{body}</p>
    </div>
  );
}

export function SourceRow({ n, name, url }: { n: number; name: string; url: string }) {
  return (
    <a href={url} target="_blank" rel="noreferrer" className="flex items-start gap-2.5 py-1.5 group">
      <span className="text-[10px] text-gray-600 mt-0.5 w-7 shrink-0">[{n}]</span>
      <span className="flex-1 min-w-0">
        <span className="text-xs text-gray-300 group-hover:text-white block">{name}</span>
        <span className="text-[10px] text-gray-600 group-hover:text-gray-400 break-all">{url}</span>
      </span>
      <ExternalLink className="w-3 h-3 text-gray-600 group-hover:text-gray-400 mt-1 shrink-0" />
    </a>
  );
}
