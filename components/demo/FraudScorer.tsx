"use client";

import { useState, useMemo } from "react";

const TYPES = ["PAYMENT", "TRANSFER", "CASH_OUT", "CASH_IN", "DEBIT"];

/**
 * A transparent, client-side fraud scorer that mirrors the signals the trained
 * models rely on most: the balance-error features and high-risk transaction types.
 * This is an educational approximation of the model's decision logic — it runs
 * entirely in your browser so anyone can experiment without installing anything.
 */
function scoreTransaction(t: {
  type: string;
  amount: number;
  oldOrg: number;
  newOrg: number;
  oldDest: number;
  newDest: number;
}) {
  const errOrig = t.newOrg + t.amount - t.oldOrg;
  const errDest = t.oldDest + t.amount - t.newDest;
  const reasons: { label: string; weight: number }[] = [];
  let score = 0;

  // High-risk transaction types (fraud in PaySim is exclusively TRANSFER + CASH_OUT)
  if (t.type === "TRANSFER" || t.type === "CASH_OUT") {
    score += 0.25;
    reasons.push({ label: `${t.type} is a high-risk transaction type for fraud`, weight: 0.25 });
  }

  // Originator account emptied
  if (t.oldOrg > 0 && t.newOrg === 0 && t.amount > 0) {
    score += 0.3;
    reasons.push({ label: "Sender account fully drained to zero", weight: 0.3 });
  }

  // Balance-error on originator side
  if (Math.abs(errOrig) > Math.max(1, 0.01 * t.amount)) {
    score += 0.2;
    reasons.push({ label: "Sender balance doesn't reconcile with the amount (errorBalanceOrig ≠ 0)", weight: 0.2 });
  }

  // Destination didn't receive the funds
  if (Math.abs(errDest) > Math.max(1, 0.01 * t.amount) && t.amount > 0) {
    score += 0.15;
    reasons.push({ label: "Recipient balance didn't increase as expected (errorBalanceDest ≠ 0)", weight: 0.15 });
  }

  // Large amount relative to balance
  if (t.amount > 200000) {
    score += 0.1;
    reasons.push({ label: "Unusually large transfer amount", weight: 0.1 });
  }

  return { score: Math.min(score, 0.99), errOrig, errDest, reasons };
}

const PRESETS = {
  legit: { type: "PAYMENT", amount: 4200, oldOrg: 52000, newOrg: 47800, oldDest: 12000, newDest: 16200 },
  fraud: { type: "TRANSFER", amount: 181000, oldOrg: 181000, newOrg: 0, oldDest: 0, newDest: 0 },
};

export function FraudScorer() {
  const [t, setT] = useState(PRESETS.fraud);

  const result = useMemo(() => scoreTransaction(t), [t]);
  const pct = Math.round(result.score * 100);
  const verdict = pct >= 50 ? "FRAUDULENT" : "LEGITIMATE";
  const color = pct >= 50 ? "text-red-600" : "text-emerald-600";
  const ring = pct >= 50 ? "#dc2626" : "#16a34a";

  const num = (k: keyof typeof t) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setT({ ...t, [k]: parseFloat(e.target.value) || 0 });

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* Inputs */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-slate-900">Build a transaction</h3>
          <div className="flex gap-2">
            <button onClick={() => setT(PRESETS.legit)} className="text-xs px-3 py-1.5 rounded-md bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-medium">Load legit example</button>
            <button onClick={() => setT(PRESETS.fraud)} className="text-xs px-3 py-1.5 rounded-md bg-red-50 text-red-700 hover:bg-red-100 font-medium">Load fraud example</button>
          </div>
        </div>

        <label className="block text-sm font-medium text-slate-700 mb-1">Transaction type</label>
        <select value={t.type} onChange={(e) => setT({ ...t, type: e.target.value })} className="w-full mb-4 rounded-lg border border-slate-300 px-3 py-2 text-sm">
          {TYPES.map((ty) => <option key={ty}>{ty}</option>)}
        </select>

        <label className="block text-sm font-medium text-slate-700 mb-1">Amount</label>
        <input type="number" value={t.amount} onChange={num("amount")} className="w-full mb-4 rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono" />

        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-xs font-semibold text-slate-500 uppercase mb-2">Sender</div>
            <label className="block text-sm text-slate-600 mb-1">Balance before</label>
            <input type="number" value={t.oldOrg} onChange={num("oldOrg")} className="w-full mb-3 rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono" />
            <label className="block text-sm text-slate-600 mb-1">Balance after</label>
            <input type="number" value={t.newOrg} onChange={num("newOrg")} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500 uppercase mb-2">Recipient</div>
            <label className="block text-sm text-slate-600 mb-1">Balance before</label>
            <input type="number" value={t.oldDest} onChange={num("oldDest")} className="w-full mb-3 rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono" />
            <label className="block text-sm text-slate-600 mb-1">Balance after</label>
            <input type="number" value={t.newDest} onChange={num("newDest")} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono" />
          </div>
        </div>
      </div>

      {/* Result */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col">
        <h3 className="font-bold text-slate-900 mb-4">Model verdict</h3>
        <div className="flex items-center gap-6 mb-6">
          <div className="relative w-28 h-28 shrink-0">
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
              <circle cx="50" cy="50" r="42" fill="none" stroke="#e2e8f0" strokeWidth="10" />
              <circle cx="50" cy="50" r="42" fill="none" stroke={ring} strokeWidth="10" strokeLinecap="round"
                strokeDasharray={`${(pct / 100) * 264} 264`} />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold text-slate-900">{pct}%</span>
            </div>
          </div>
          <div>
            <div className="text-sm text-slate-500">Fraud risk score</div>
            <div className={`text-2xl font-extrabold ${color}`}>{verdict}</div>
          </div>
        </div>

        <div className="text-sm font-semibold text-slate-700 mb-2">Why the model thinks this:</div>
        {result.reasons.length === 0 ? (
          <p className="text-sm text-slate-500">No strong fraud signals detected — this looks like normal activity.</p>
        ) : (
          <ul className="space-y-2">
            {result.reasons.map((r, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <span className="mt-1 w-2 h-2 rounded-full bg-red-500 shrink-0" />
                <span className="text-slate-700">{r.label}</span>
                <span className="ml-auto text-xs font-mono text-slate-400">+{r.weight.toFixed(2)}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto pt-4 border-t border-slate-100 text-xs text-slate-400 font-mono">
          errorBalanceOrig = {result.errOrig.toLocaleString()} · errorBalanceDest = {result.errDest.toLocaleString()}
        </div>
      </div>
    </div>
  );
}
