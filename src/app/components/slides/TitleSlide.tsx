import { Zap } from "lucide-react";
import { LGMark } from "../LGLogo";

const topics = [
  "SA EV market",
  "Charging infrastructure",
  "SA competitors",
  "African landscape",
  "Global benchmarks",
  "WesBank EV strategy",
  "Fleet electrification",
  "Customer retention",
  "Market entry model",
];

export default function TitleSlide() {
  return (
    <div className="min-h-full bg-slate-950 text-white relative overflow-hidden flex items-center">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]" />
      <div className="absolute -top-40 right-0 w-[520px] h-[520px] rounded-full bg-emerald-600/20 blur-3xl" />
      <div className="absolute -bottom-40 -left-20 w-[420px] h-[420px] rounded-full bg-green-500/10 blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-6 sm:px-10 py-16 w-full text-center">
        <div className="inline-flex w-16 h-16 rounded-2xl bg-emerald-500 items-center justify-center mb-8">
          <Zap className="w-8 h-8 text-white" />
        </div>

        <p className="text-[11px] tracking-[0.25em] uppercase text-emerald-300 font-semibold mb-4">
          EV Market, Infrastructure &amp; Strategy Research
        </p>
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-tight">
          Electrification of SA:
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-300 to-cyan-200">
            the case for bold action
          </span>
        </h1>
        <p className="text-sm text-gray-400 mt-6 max-w-2xl mx-auto">
          A fact-based view of South Africa's EV market, the charging infrastructure landscape, competitive
          dynamics locally and globally, and the integrated platform strategy that can make WesBank the
          country's central EV transition enabler.
        </p>

        <div className="flex flex-wrap justify-center gap-2 mt-8">
          {topics.map((t) => (
            <span
              key={t}
              className="text-[11px] px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-gray-300"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-center gap-1.5 mt-12 text-[10px] text-gray-500">
          <LGMark className="w-3.5 h-3.5" />
          <span>Prepared by L&amp;G Consultancy · June 2026 · Confidential</span>
        </div>
      </div>
    </div>
  );
}
