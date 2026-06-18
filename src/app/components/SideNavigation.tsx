import { useState } from "react";
import { ChevronLeft, ChevronRight, Zap } from "lucide-react";
import { sections, slideIndexByKey, TOTAL_SLIDES } from "../report.config";
import { LGMark } from "./LGLogo";

const dotColor: Record<string, string> = {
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

export default function SideNavigation({
  current,
  goTo,
  collapsed,
  setCollapsed,
}: {
  current: number;
  goTo: (i: number) => void;
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
}) {
  const [_hovered, setHovered] = useState<string | null>(null);
  void setHovered;

  return (
    <aside
      className={`hidden lg:flex flex-col fixed inset-y-0 left-0 z-40 bg-slate-950/95 border-r border-white/10 backdrop-blur transition-all duration-300 ${
        collapsed ? "w-14" : "w-64"
      }`}
    >
      {/* header */}
      <div className="flex items-center gap-2.5 px-3 py-4 border-b border-white/5">
        <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center shrink-0">
          <Zap className="w-4 h-4 text-white" />
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <div className="text-xs font-semibold text-white truncate">Electrification of SA</div>
            <div className="text-[10px] text-gray-500 truncate">EV strategy &amp; market analysis</div>
          </div>
        )}
      </div>

      {/* nav */}
      <nav className="flex-1 overflow-y-auto py-3 px-2">
        {sections.map((sec) => (
          <div key={sec.key} className="mb-3">
            {!collapsed && (
              <div className="px-2 mb-1 flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${dotColor[sec.color] ?? "bg-slate-400"}`} />
                <span className="text-[10px] tracking-widest uppercase text-gray-500 font-semibold">
                  {sec.title}
                </span>
              </div>
            )}
            {sec.slides.map((s) => {
              const idx = slideIndexByKey[s.key];
              const active = idx === current;
              return (
                <button
                  key={s.key}
                  onClick={() => goTo(idx)}
                  title={s.label}
                  className={`w-full text-left rounded-lg transition-colors flex items-center gap-2 ${
                    collapsed ? "justify-center px-0 py-2" : "px-2.5 py-1.5"
                  } ${
                    active
                      ? "bg-white/10 text-white"
                      : "text-gray-400 hover:text-gray-200 hover:bg-white/5"
                  }`}
                >
                  {collapsed ? (
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        active ? dotColor[sec.color] ?? "bg-slate-400" : "bg-white/20"
                      }`}
                    />
                  ) : (
                    <span className="text-xs truncate">{s.label}</span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* footer */}
      <div className="border-t border-white/5 px-3 py-3">
        <div className="h-1 bg-white/10 rounded-full overflow-hidden mb-2.5">
          <div
            className="h-full bg-emerald-500 rounded-full transition-all duration-300"
            style={{ width: `${((current + 1) / TOTAL_SLIDES) * 100}%` }}
          />
        </div>
        <div className="flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center gap-1.5 text-[10px] text-gray-500">
              <LGMark className="w-3.5 h-3.5" />
              <span>by L&amp;G Consultancy</span>
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="text-gray-500 hover:text-gray-300 p-1 rounded-md hover:bg-white/5"
            title={collapsed ? "Expand" : "Collapse"}
          >
            {collapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </aside>
  );
}
