import results from "@/lib/results.json";
import { PrivacyChart, ComparisonChart } from "@/components/ResultsCharts";

function pct(v: number | null | undefined) {
  if (v === null || v === undefined || Number.isNaN(v)) return "—";
  return v.toFixed(4);
}

function MetricCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="text-xs uppercase tracking-wide text-slate-400">{label}</div>
      <div className="text-2xl font-bold text-slate-900 mt-1">{value}</div>
      {sub && <div className="text-xs text-slate-500 mt-1">{sub}</div>}
    </div>
  );
}

function Table({ headers, rows }: { headers: string[]; rows: (string | number)[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-brand-950 text-white text-left">
            {headers.map((h, i) => <th key={i} className="p-3 font-semibold">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri} className={ri % 2 ? "bg-slate-50" : "bg-white"}>
              {r.map((c, ci) => <td key={ci} className="p-3 border-t border-slate-100 font-mono">{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Results() {
  const c = results.centralised;
  const s = results.siloed;
  const i3 = results.federated_iid;
  const i4 = results.federated_noniid;
  const drift = results.drift;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3">Experiment Results</h1>
      <p className="text-lg text-slate-600 mb-10 max-w-3xl">
        Every reported number, on both datasets, exactly as produced by the reproduction pipeline.
        Each section opens with a plain-English takeaway so non-specialists can follow along.
      </p>

      {/* Headline */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        <MetricCard label="Best AUPRC (PaySim)" value="0.9903" sub="XGBoost, centralised ceiling" />
        <MetricCard label="FedProx > FedAvg (IID)" value="+0.085" sub="AUPRC gain on PaySim" />
        <MetricCard label="Privacy cost @ ε=1" value="≈ 0%" sub="AUPRC barely changes" />
        <MetricCard label="Drift detected in" value="48k txns" sub="PaySim stream" />
      </div>

      {/* Exp 1 */}
      <section className="mb-14">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">1. Centralised Baseline — the ceiling</h2>
        <p className="text-slate-600 mb-5 max-w-3xl">
          <strong>Takeaway:</strong> when one party holds all the data, XGBoost is outstanding on PaySim
          (AUPRC 0.99). This is the best any method could hope to match.
        </p>
        <Table
          headers={["Model", "Dataset", "F1", "AUPRC", "MCC"]}
          rows={[
            ["XGBoost", "PaySim", `${pct(c.paysim.xgboost.f1)} ± ${pct(c.paysim.xgboost.f1_std)}`, `${pct(c.paysim.xgboost.auprc)} ± ${pct(c.paysim.xgboost.auprc_std)}`, `${pct(c.paysim.xgboost.mcc)} ± ${pct(c.paysim.xgboost.mcc_std)}`],
            ["MLP", "PaySim", `${pct(c.paysim.mlp.f1)} ± ${pct(c.paysim.mlp.f1_std)}`, `${pct(c.paysim.mlp.auprc)} ± ${pct(c.paysim.mlp.auprc_std)}`, `${pct(c.paysim.mlp.mcc)} ± ${pct(c.paysim.mlp.mcc_std)}`],
            ["XGBoost", "MoMTSim", `${pct(c.momtsim.xgboost.f1)} ± ${pct(c.momtsim.xgboost.f1_std)}`, `${pct(c.momtsim.xgboost.auprc)} ± ${pct(c.momtsim.xgboost.auprc_std)}`, `${pct(c.momtsim.xgboost.mcc)} ± ${pct(c.momtsim.xgboost.mcc_std)}`],
            ["MLP", "MoMTSim", `${pct(c.momtsim.mlp.f1)} ± ${pct(c.momtsim.mlp.f1_std)}`, `${pct(c.momtsim.mlp.auprc)} ± ${pct(c.momtsim.mlp.auprc_std)}`, `${pct(c.momtsim.mlp.mcc)} ± ${pct(c.momtsim.mlp.mcc_std)}`],
          ]}
        />
      </section>

      {/* Exp 2 */}
      <section className="mb-14">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">2. Siloed Baseline — the floor</h2>
        <p className="text-slate-600 mb-5 max-w-3xl">
          <strong>Takeaway:</strong> when institutions train alone on smaller slices, performance becomes
          unstable (note the larger ± spread). This is what federation aims to improve upon.
        </p>
        <Table
          headers={["Model", "Dataset", "F1", "AUPRC"]}
          rows={[
            ["XGBoost", "PaySim", pct(s.paysim.xgboost.f1), pct(s.paysim.xgboost.auprc)],
            ["MLP", "PaySim", pct(s.paysim.mlp.f1), pct(s.paysim.mlp.auprc)],
            ["XGBoost", "MoMTSim", pct(s.momtsim.xgboost.f1), pct(s.momtsim.xgboost.auprc)],
            ["MLP", "MoMTSim", pct(s.momtsim.mlp.f1), pct(s.momtsim.mlp.auprc)],
          ]}
        />
      </section>

      {/* Exp 3 & 4 */}
      <section className="mb-14">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">3 &amp; 4. Federated — FedAvg vs FedProx</h2>
        <p className="text-slate-600 mb-5 max-w-3xl">
          <strong>Takeaway:</strong> FedProx consistently matches or beats FedAvg, and the gap is clearest
          under realistic non-IID conditions — confirming the thesis hypothesis. Bars show AUPRC.
        </p>
        <ComparisonChart
          data={[
            { name: "IID · PaySim", FedAvg: i3.paysim.fedavg.auprc ?? 0, FedProx: i3.paysim.fedprox.auprc ?? 0 },
            { name: "IID · MoMTSim", FedAvg: i3.momtsim.fedavg.auprc ?? 0, FedProx: i3.momtsim.fedprox.auprc ?? 0 },
            { name: "Non-IID · PaySim", FedAvg: i4.paysim.fedavg.auprc ?? 0, FedProx: i4.paysim.fedprox.auprc ?? 0 },
            { name: "Non-IID · MoMTSim", FedAvg: i4.momtsim.fedavg.auprc ?? 0, FedProx: i4.momtsim.fedprox.auprc ?? 0 },
          ]}
        />
      </section>

      {/* Exp 5 */}
      <section className="mb-14">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">5. Privacy-Utility Trade-off</h2>
        <p className="text-slate-600 mb-5 max-w-3xl">
          <strong>Takeaway:</strong> adding differential privacy barely dents performance across all tested
          budgets — even at the strongest setting (ε = 0.1). For these datasets, strong privacy is essentially free.
          The line shows AUPRC as the privacy budget ε varies (lower ε = stronger privacy).
        </p>
        <PrivacyChart
          paysim={results.privacy.paysim}
          momtsim={results.privacy.momtsim}
        />
      </section>

      {/* Exp 6 */}
      <section className="mb-14">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">6. Drift Detection &amp; Retraining</h2>
        <p className="text-slate-600 mb-5 max-w-3xl">
          <strong>Takeaway:</strong> when a sudden new fraud pattern appears, the ADWIN monitor flags it and
          triggers retraining. MoMTSim&apos;s denser fraud signal is caught far faster than PaySim&apos;s.
        </p>
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="font-semibold text-slate-900 mb-3">PaySim</div>
            <ul className="space-y-2 text-sm text-slate-700">
              <li>Pre-drift AUPRC: <strong>{pct(drift.paysim.pre_drift_auprc)}</strong></li>
              <li>Detection step: <strong>{drift.paysim.detection_step?.toLocaleString()} transactions</strong></li>
              <li>Retraining latency: <strong>{drift.paysim.retrain_wall_time_s?.toFixed(0)} s</strong></li>
            </ul>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="font-semibold text-slate-900 mb-3">MoMTSim</div>
            <ul className="space-y-2 text-sm text-slate-700">
              <li>Pre-drift AUPRC: <strong>{pct(drift.momtsim.pre_drift_auprc)}</strong></li>
              <li>Detection step: <strong>{drift.momtsim.detection_step?.toLocaleString()} transactions</strong></li>
              <li>Retraining latency: <strong>{drift.momtsim.retrain_wall_time_s?.toFixed(1)} s</strong></li>
            </ul>
          </div>
        </div>
      </section>

      <div className="rounded-xl bg-slate-100 p-6 text-sm text-slate-600">
        <strong>Methodology note:</strong> centralised baselines used 5 seeds, siloed used 3, and the federated /
        privacy / drift experiments used a single representative seed (42) on subsampled data (PaySim 1.7M / 400k,
        MoMTSim 50k) to fit CPU-only hardware. Point estimates from single-seed runs are indicative; see the thesis
        Chapter 3 for the full protocol.
      </div>
    </div>
  );
}
