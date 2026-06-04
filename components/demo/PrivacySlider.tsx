"use client";

import { useState } from "react";
import results from "@/lib/results.json";

const LEVELS = [
  { eps: "0.1", label: "ε = 0.1", desc: "Strongest privacy — heavy noise added" },
  { eps: "1", label: "ε = 1", desc: "Strong privacy, a common production target" },
  { eps: "5", label: "ε = 5", desc: "Moderate privacy" },
  { eps: "10", label: "ε = 10", desc: "Weak privacy guarantee" },
  { eps: "∞", label: "ε = ∞", desc: "No privacy protection at all" },
];

export function PrivacySlider() {
  const [idx, setIdx] = useState(1);
  const level = LEVELS[idx];
  const pay = results.privacy.paysim.find((p) => p.eps === level.eps);
  const mom = results.privacy.momtsim.find((p) => p.eps === level.eps);

  // Visual noise intensity (more noise at lower epsilon)
  const noise = [0.9, 0.5, 0.25, 0.12, 0][idx];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <h3 className="font-bold text-slate-900 mb-1">Drag to change the privacy budget</h3>
      <p className="text-sm text-slate-500 mb-6">
        Lower ε = stronger privacy = more random noise added to protect individuals. See how little
        accuracy is actually lost.
      </p>

      <input
        type="range"
        min={0}
        max={4}
        step={1}
        value={idx}
        onChange={(e) => setIdx(parseInt(e.target.value))}
        className="w-full accent-brand-600 mb-2"
      />
      <div className="flex justify-between text-xs text-slate-400 mb-6 font-mono">
        {LEVELS.map((l, i) => <span key={i} className={i === idx ? "text-brand-700 font-bold" : ""}>{l.label}</span>)}
      </div>

      <div className="rounded-xl bg-brand-950 text-white p-5 mb-6">
        <div className="text-lg font-bold">{level.label}</div>
        <div className="text-sm text-brand-200">{level.desc}</div>
      </div>

      {/* Noise visualisation */}
      <div className="mb-6">
        <div className="text-xs text-slate-500 mb-2">Added privacy noise (illustrative)</div>
        <div className="flex gap-0.5 h-10 items-end">
          {Array.from({ length: 40 }).map((_, i) => {
            const h = 20 + Math.sin(i * 1.3) * 10 + (Math.random() - 0.5) * noise * 60;
            return <div key={i} className="flex-1 bg-brand-400 rounded-sm" style={{ height: `${Math.max(4, Math.min(40, h))}px`, opacity: 0.4 + noise * 0.6 }} />;
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-lg border border-slate-200 p-4">
          <div className="text-xs text-slate-400 uppercase">PaySim AUPRC</div>
          <div className="text-2xl font-bold text-brand-700">{pay?.auprc.toFixed(4) ?? "—"}</div>
        </div>
        <div className="rounded-lg border border-slate-200 p-4">
          <div className="text-xs text-slate-400 uppercase">MoMTSim AUPRC</div>
          <div className="text-2xl font-bold text-emerald-600">{mom?.auprc.toFixed(4) ?? "—"}</div>
        </div>
      </div>

      <p className="text-xs text-slate-400 mt-4">
        Key finding: across every privacy level, AUPRC stays almost flat. For these datasets, the model can
        offer strong mathematical privacy guarantees at essentially no cost to fraud-detection accuracy.
      </p>
    </div>
  );
}
