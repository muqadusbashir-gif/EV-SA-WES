import { themes, type ThemeKey, type HeroStat } from "./primitives";

export interface SectionHeaderProps {
  theme: ThemeKey;
  sectionNumber: string;
  sectionTitle: string;
  subtitle: string;
  stats: HeroStat[];
}

export default function SectionHeaderSlide({
  theme: themeKey,
  sectionNumber,
  sectionTitle,
  subtitle,
  stats,
}: SectionHeaderProps) {
  const theme = themes[themeKey];
  return (
    <div className={`min-h-full text-white relative overflow-hidden flex items-center ${theme.hero}`}>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
      <div className="relative max-w-4xl mx-auto px-6 sm:px-10 py-16 w-full">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 bg-black/30 text-2xl font-bold ${theme.kicker}`}>
          {sectionNumber}
        </div>
        <p className="text-[11px] tracking-widest uppercase font-semibold text-white/60 mb-3">
          Section {sectionNumber}
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">{sectionTitle}</h1>
        <p className="text-sm text-white/70 mt-4 max-w-2xl">{subtitle}</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-10">
          {stats.map((s) => (
            <div key={s.label} className="bg-black/25 rounded-xl p-4">
              <div className="text-xl font-bold tracking-tight">{s.value}</div>
              <div className="text-[10px] text-white/60 mt-1">{s.label}</div>
              {s.note && <div className="text-[9px] text-white/40 mt-1">{s.note}</div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
