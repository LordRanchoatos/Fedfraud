"use client";

import { useState, useEffect, useRef } from "react";

const N_CLIENTS = 10;
const N_ROUNDS = 5;

// Approximate per-round AUPRC trajectory (FedProx, non-IID PaySim) — illustrative,
// anchored to the real final values produced by the experiments.
const TRAJECTORY = [0.191, 0.237, 0.241, 0.243, 0.430];

export function FederatedSim() {
  const [round, setRound] = useState(0);
  const [phase, setPhase] = useState<"idle" | "training" | "uploading" | "aggregating">("idle");
  const [running, setRunning] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const reset = () => {
    if (timer.current) clearTimeout(timer.current);
    setRound(0);
    setPhase("idle");
    setRunning(false);
  };

  const start = () => {
    reset();
    setRunning(true);
    step(1);
  };

  const step = (r: number) => {
    if (r > N_ROUNDS) {
      setPhase("idle");
      setRunning(false);
      return;
    }
    setRound(r);
    setPhase("training");
    timer.current = setTimeout(() => {
      setPhase("uploading");
      timer.current = setTimeout(() => {
        setPhase("aggregating");
        timer.current = setTimeout(() => step(r + 1), 900);
      }, 900);
    }, 1100);
  };

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const auprc = round > 0 ? TRAJECTORY[Math.min(round, N_ROUNDS) - 1] : 0;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h3 className="font-bold text-slate-900">Watch federated training, round by round</h3>
          <p className="text-sm text-slate-500">10 institutions · 5 communication rounds · FedProx</p>
        </div>
        <div className="flex gap-2">
          <button onClick={start} disabled={running} className="px-4 py-2 rounded-lg bg-brand-600 text-white text-sm font-semibold hover:bg-brand-700 disabled:opacity-50">
            {running ? "Running…" : "▶ Start training"}
          </button>
          <button onClick={reset} className="px-4 py-2 rounded-lg bg-slate-100 text-slate-700 text-sm font-semibold hover:bg-slate-200">Reset</button>
        </div>
      </div>

      {/* Server */}
      <div className="flex flex-col items-center mb-2">
        <div className={`px-5 py-3 rounded-xl font-semibold text-sm transition ${
          phase === "aggregating" ? "bg-brand-600 text-white scale-105 shadow-lg" : "bg-brand-950 text-white"
        }`}>
          🖥️ Central Server {phase === "aggregating" && "· averaging updates…"}
        </div>
        <div className="h-6 w-px bg-slate-300" />
      </div>

      {/* Clients */}
      <div className="grid grid-cols-5 gap-2 mb-6">
        {Array.from({ length: N_CLIENTS }).map((_, i) => {
          const active = phase === "training";
          const up = phase === "uploading";
          return (
            <div key={i} className={`rounded-lg border p-2 text-center text-xs transition ${
              active ? "border-amber-400 bg-amber-50" : up ? "border-brand-400 bg-brand-50" : "border-slate-200 bg-slate-50"
            }`}>
              <div className="text-lg">🏦</div>
              <div className="text-slate-500">Bank {i + 1}</div>
              <div className="text-[10px] mt-1 h-3">
                {active && <span className="text-amber-600">training…</span>}
                {up && <span className="text-brand-600">↑ weights</span>}
              </div>
            </div>
          );
        })}
      </div>

      {/* Progress */}
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="rounded-lg bg-slate-50 p-4 text-center">
          <div className="text-xs text-slate-400 uppercase">Round</div>
          <div className="text-2xl font-bold text-slate-900">{round} / {N_ROUNDS}</div>
        </div>
        <div className="rounded-lg bg-slate-50 p-4 text-center">
          <div className="text-xs text-slate-400 uppercase">Phase</div>
          <div className="text-sm font-semibold text-slate-700 capitalize mt-2">{phase === "idle" ? (round === N_ROUNDS ? "complete ✓" : "ready") : phase}</div>
        </div>
        <div className="rounded-lg bg-slate-50 p-4 text-center">
          <div className="text-xs text-slate-400 uppercase">Global AUPRC</div>
          <div className="text-2xl font-bold text-brand-700">{auprc ? auprc.toFixed(3) : "—"}</div>
        </div>
      </div>

      <div className="mt-4 h-2 rounded-full bg-slate-100 overflow-hidden">
        <div className="h-full bg-brand-500 transition-all duration-500" style={{ width: `${(round / N_ROUNDS) * 100}%` }} />
      </div>

      <p className="text-xs text-slate-400 mt-4">
        Notice: raw transactions never leave the banks. Only model weights (the orange &quot;↑ weights&quot; step)
        travel to the server, where they are averaged into an improved global model.
      </p>
    </div>
  );
}
