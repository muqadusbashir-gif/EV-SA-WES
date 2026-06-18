import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Menu, X, Zap } from "lucide-react";
import PasswordGate from "./components/PasswordGate";
import SideNavigation from "./components/SideNavigation";
import { flatSlides, sections, slideIndexByKey, TOTAL_SLIDES } from "./report.config";
import { LGMark } from "./components/LGLogo";

const chipColor: Record<string, string> = {
  red: "bg-red-400",
  amber: "bg-amber-400",
  sky: "bg-sky-400",
  teal: "bg-teal-400",
  emerald: "bg-emerald-400",
  violet: "bg-violet-400",
  rose: "bg-rose-400",
  indigo: "bg-indigo-400",
  orange: "bg-orange-400",
  cyan: "bg-cyan-400",
  lime: "bg-lime-400",
  fuchsia: "bg-fuchsia-400",
  slate: "bg-slate-400",
};

export default function App() {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(true);
  const [collapsed, setCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const goTo = useCallback(
    (i: number) => {
      if (i < 0 || i >= TOTAL_SLIDES || i === current) return;
      setVisible(false);
      setTimeout(() => {
        setCurrent(i);
        setVisible(true);
        document.getElementById("slide-scroll")?.scrollTo({ top: 0 });
      }, 180);
      setDrawerOpen(false);
    },
    [current]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") goTo(current + 1);
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") goTo(current - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, goTo]);

  const currentSection = sections.find((s) =>
    s.slides.some((sl) => slideIndexByKey[sl.key] === current)
  );

  const currentSlide = flatSlides[current];
  const CurrentComponent = currentSlide?.Component;

  return (
    <PasswordGate>
      <div className="h-screen bg-slate-950 flex flex-col">
        <SideNavigation
          current={current}
          goTo={goTo}
          collapsed={collapsed}
          setCollapsed={setCollapsed}
        />

        {/* mobile top bar */}
        <div className="lg:hidden flex items-center gap-3 px-4 py-3 bg-slate-950/95 border-b border-white/10 z-30">
          <button onClick={() => setDrawerOpen(true)} className="text-gray-300 p-1">
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex-1 min-w-0">
            <div className="text-xs text-white font-medium truncate">{currentSlide?.label ?? ""}</div>
            <div className="h-0.5 bg-white/10 rounded-full mt-1.5 overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all"
                style={{ width: `${((current + 1) / TOTAL_SLIDES) * 100}%` }}
              />
            </div>
          </div>
          <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
        </div>

        {/* mobile drawer */}
        {drawerOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            <div className="w-72 bg-slate-950 border-r border-white/10 flex flex-col">
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500 flex items-center justify-center">
                    <Zap className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span className="text-xs font-semibold text-white">Electrification of SA</span>
                </div>
                <button onClick={() => setDrawerOpen(false)} className="text-gray-400 p-1">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto py-3 px-2">
                {sections.map((sec) => (
                  <div key={sec.key} className="mb-3">
                    <div className="px-2 mb-1 flex items-center gap-1.5">
                      <span className={`w-1.5 h-1.5 rounded-full ${chipColor[sec.color] ?? "bg-slate-400"}`} />
                      <span className="text-[10px] tracking-widest uppercase text-gray-500 font-semibold">
                        {sec.title}
                      </span>
                    </div>
                    {sec.slides.map((s) => {
                      const idx = slideIndexByKey[s.key];
                      return (
                        <button
                          key={s.key}
                          onClick={() => goTo(idx)}
                          className={`w-full text-left rounded-lg px-2.5 py-1.5 text-xs ${
                            idx === current
                              ? "bg-white/10 text-white"
                              : "text-gray-400 hover:bg-white/5"
                          }`}
                        >
                          {s.label}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </nav>
              <div className="border-t border-white/5 px-4 py-3 flex items-center gap-1.5 text-[10px] text-gray-500">
                <LGMark className="w-3.5 h-3.5" />
                <span>by L&amp;G Consultancy</span>
              </div>
            </div>
            <div className="flex-1 bg-black/60" onClick={() => setDrawerOpen(false)} />
          </div>
        )}

        {/* slide */}
        <main
          id="slide-scroll"
          className={`flex-1 overflow-y-auto transition-all duration-300 ${
            collapsed ? "lg:ml-14" : "lg:ml-64"
          }`}
        >
          <div
            className={`min-h-full transition-opacity duration-350 ${
              visible ? "opacity-100" : "opacity-0"
            }`}
          >
            {CurrentComponent && (
              <CurrentComponent {...(currentSlide.props ?? {})} />
            )}
          </div>
        </main>

        {/* mobile bottom bar */}
        <div className="lg:hidden flex items-center justify-between gap-3 px-4 py-2.5 bg-slate-950/95 border-t border-white/10 z-30">
          <button
            onClick={() => goTo(current - 1)}
            disabled={current === 0}
            className="flex items-center gap-1 text-xs text-gray-300 disabled:text-gray-700 p-1.5"
          >
            <ChevronLeft className="w-4 h-4" /> Prev
          </button>
          <div className="flex items-center gap-1">
            {sections.map((sec) => {
              const first = slideIndexByKey[sec.slides[0].key];
              const active = currentSection?.key === sec.key;
              return (
                <button
                  key={sec.key}
                  onClick={() => goTo(first)}
                  className={`h-1.5 rounded-full transition-all ${
                    active ? `w-5 ${chipColor[sec.color] ?? "bg-slate-400"}` : "w-1.5 bg-white/20"
                  }`}
                  title={sec.title}
                />
              );
            })}
          </div>
          <button
            onClick={() => goTo(current + 1)}
            disabled={current === TOTAL_SLIDES - 1}
            className="flex items-center gap-1 text-xs text-gray-300 disabled:text-gray-700 p-1.5"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* desktop prev/next floating */}
        <div className="hidden lg:flex fixed bottom-5 right-6 z-40 gap-2">
          <button
            onClick={() => goTo(current - 1)}
            disabled={current === 0}
            className="w-9 h-9 rounded-full bg-white/[0.07] border border-white/10 backdrop-blur flex items-center justify-center text-gray-300 hover:bg-white/15 disabled:opacity-30 disabled:hover:bg-white/[0.07]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => goTo(current + 1)}
            disabled={current === TOTAL_SLIDES - 1}
            className="w-9 h-9 rounded-full bg-white/[0.07] border border-white/10 backdrop-blur flex items-center justify-center text-gray-300 hover:bg-white/15 disabled:opacity-30 disabled:hover:bg-white/[0.07]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </PasswordGate>
  );
}
