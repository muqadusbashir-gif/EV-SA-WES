import { useEffect, useState } from "react";
import { Lock, Zap } from "lucide-react";
import { LGMark } from "./LGLogo";

const PASSWORD = "ev2026";
const STORAGE_KEY = "ev-sa-unlocked";

export default function PasswordGate({ children }: { children: React.ReactNode }) {
  const [unlocked, setUnlocked] = useState(false);
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY) === "true") setUnlocked(true);
  }, []);

  if (unlocked) return <>{children}</>;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value === PASSWORD) {
      sessionStorage.setItem(STORAGE_KEY, "true");
      setUnlocked(true);
    } else {
      setError(true);
      setValue("");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-emerald-600/15 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-green-500/10 blur-3xl" />

      <div className="relative w-full max-w-sm">
        <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
          <div className="flex flex-col items-center mb-6">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500 flex items-center justify-center mb-4">
              <Zap className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-white text-lg font-semibold tracking-tight">
              Electrification of SA
            </h1>
            <p className="text-gray-400 text-xs mt-1 text-center">
              EV market, charging infrastructure &amp; WesBank strategy
            </p>
          </div>

          <form onSubmit={submit} className="space-y-3">
            <div className="relative">
              <Lock className="w-3.5 h-3.5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                value={value}
                onChange={(e) => {
                  setValue(e.target.value);
                  setError(false);
                }}
                placeholder="Enter access password"
                autoFocus
                className="w-full bg-black/30 border border-white/10 rounded-lg pl-9 pr-3 py-2.5 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-emerald-400/50"
              />
            </div>
            {error && (
              <p className="text-red-400 text-xs">Incorrect password. Please try again.</p>
            )}
            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium rounded-lg py-2.5 transition-colors"
            >
              View report
            </button>
          </form>
        </div>

        <div className="flex items-center justify-center gap-1.5 mt-5 text-[10px] text-gray-500">
          <LGMark className="w-3.5 h-3.5" />
          <span>Prepared by L&amp;G Consultancy · Confidential</span>
        </div>
      </div>
    </div>
  );
}
