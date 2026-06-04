"use client";

import { useState, useRef, useEffect } from "react";

const TOTAL = 60;
const INJECT_AT = 36; // 60th percentile
const DETECT_AT = 44; // a few steps after injection

export function DriftDemo() {
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const start = () => {
    setStep(0);
    setRunning(true);
    timer.current = setInterval(() => {
      setStep((s) => {
        if (s >= TOTAL) {
          if (timer.current) clearInterval(timer.current);
          setRunning(false);
          return s;
        }
        return s + 1;
      });
    }, 120);
  };

  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);

  const injected = step >= INJECT_AT;
  const detected = step >= DETECT_AT;

  // error rate per step
  const bars = Array.from({ length: TOTAL }).map((_, i) => {
    if (i >= step) return 0;
    const base = 0.1 + Math.random() * 0.08;
    const drifted = i >= INJECT_AT ? 0.45 + Math.random() * 0.2 : base;
    return drifted;
  });

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-bold text-slate-900">Concept drift &amp; automatic detection</h3>
          <p className="text-sm text-slate-500">A new fraud pattern appears mid-stream — watch ADWIN catch it.</p>
        </div>
        <button onClick={start} disabled={running} className="px-4 py-2 rounded-lg bg-brand-600 text-white text-sm font-semibold hover:bg-brand-700 disabled:opacity-50">
          {running ? "Streaming…" : "▶ Stream transactions"}
        </button>
      </div>

      {/* Stream */}
      <div className="relative flex gap-0.5 h-32 items-end mb-2 bg-slate-50 rounded-lg p-2">
        {bars.map((h, i) => {
          const isInject = i === INJECT_AT;
          const post = i >= INJECT_AT;
          return (
            <div key={i} className="flex-1 relative flex items-end">
              <div
                className={`w-full rounded-sm transition-all ${post ? "bg-red-400" : "bg-emerald-400"}`}
                style={{ height: `${h * 100}%` }}
              />
              {isInject && (
                <div className="absolute -top-1 left-1/2 -translate-x-1/2 text-[10px] text-red-600 font-bold whitespace-nowrap">
                  ↑ drift injected
                </div>
              )}
            </div>
          );
        })}
        {detected && (
          <div className="absolute top-2 right-2 px-2 py-1 rounded bg-red-600 text-white text-xs font-bold animate-pulse">
            ⚠ DRIFT DETECTED
          </div>
        )}
      </div>
      <div className="flex justify-between text-xs text-slate-400 mb-6">
        <span>model error rate per transaction</span>
        <span>{step} / {TOTAL} transactions</span>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className={`rounded-lg p-4 text-center transition ${injected ? "bg-amber-50 border border-amber-300" : "bg-slate-50"}`}>
          <div className="text-xs text-slate-400 uppercase">Drift injected</div>
          <div className="text-sm font-semibold mt-1">{injected ? "Yes — fraud pattern shifted" : "Not yet"}</div>
        </div>
        <div className={`rounded-lg p-4 text-center transition ${detected ? "bg-red-50 border border-red-300" : "bg-slate-50"}`}>
          <div className="text-xs text-slate-400 uppercase">ADWIN status</div>
          <div className="text-sm font-semibold mt-1">{detected ? "Drift detected!" : "Monitoring…"}</div>
        </div>
        <div className={`rounded-lg p-4 text-center transition ${detected ? "bg-emerald-50 border border-emerald-300" : "bg-slate-50"}`}>
          <div className="text-xs text-slate-400 uppercase">Action</div>
          <div className="text-sm font-semibold mt-1">{detected ? "↻ Retraining triggered" : "—"}</div>
        </div>
      </div>

      <p className="text-xs text-slate-400 mt-4">
        ADWIN watches the model&apos;s error rate. When errors spike after a new fraud pattern emerges, it
        signals drift and the MLOps pipeline automatically retrains the model on the fresh data.
      </p>
    </div>
  );
}
