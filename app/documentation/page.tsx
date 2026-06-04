import { CodeBlock } from "@/components/CodeBlock";
import Link from "next/link";

const toc = [
  { id: "overview", label: "0. What you'll build" },
  { id: "requirements", label: "1. Machine requirements" },
  { id: "setup", label: "2. Install the code" },
  { id: "data", label: "3. Get the datasets" },
  { id: "smoke", label: "4. Smoke test" },
  { id: "exp1", label: "5. Exp 1 — Centralised" },
  { id: "exp2", label: "6. Exp 2 — Siloed" },
  { id: "exp3", label: "7. Exp 3 — Federated IID" },
  { id: "exp4", label: "8. Exp 4 — Non-IID" },
  { id: "exp5", label: "9. Exp 5 — Privacy" },
  { id: "exp6", label: "10. Exp 6 — Drift" },
  { id: "auto", label: "11. Run everything" },
  { id: "troubleshoot", label: "12. Troubleshooting" },
];

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 mb-14">
      <h2 className="text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200">{title}</h2>
      <div className="prose-custom">{children}</div>
    </section>
  );
}

function Callout({ type = "info", children }: { type?: "info" | "warn" | "tip"; children: React.ReactNode }) {
  const styles = {
    info: "bg-blue-50 border-blue-300 text-blue-900",
    warn: "bg-amber-50 border-amber-300 text-amber-900",
    tip: "bg-emerald-50 border-emerald-300 text-emerald-900",
  }[type];
  const icon = { info: "ℹ️", warn: "⚠️", tip: "💡" }[type];
  return (
    <div className={`border-l-4 ${styles} rounded-r-lg px-4 py-3 my-4 text-sm`}>
      <span className="mr-2">{icon}</span>
      {children}
    </div>
  );
}

export default function Documentation() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="grid lg:grid-cols-[240px_1fr] gap-10">
        {/* TOC */}
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <div className="text-xs font-semibold uppercase text-slate-400 mb-3">On this page</div>
            <nav className="space-y-1 text-sm">
              {toc.map((t) => (
                <a key={t.id} href={`#${t.id}`} className="block px-3 py-1.5 rounded text-slate-600 hover:bg-slate-100 hover:text-brand-700">
                  {t.label}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        {/* Content */}
        <div>
          <div className="mb-10">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3">Replication Tutorial</h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              A complete, beginner-friendly walkthrough to reproduce the entire study from a
              blank machine. No prior machine-learning experience is required — every command
              is provided and explained.
            </p>
          </div>

          <Section id="overview" title="0. What you'll build">
            <p>
              By the end of this tutorial you will have run <strong>six experiments</strong> on
              <strong> two datasets</strong>, producing every result reported in the thesis:
            </p>
            <ul>
              <li><strong>Experiment 1 — Centralised baseline:</strong> the performance ceiling (one party holds all data).</li>
              <li><strong>Experiment 2 — Siloed baseline:</strong> the performance floor (each party trains alone).</li>
              <li><strong>Experiment 3 — Federated IID:</strong> collaboration on evenly-distributed data (FedAvg vs FedProx).</li>
              <li><strong>Experiment 4 — Federated Non-IID:</strong> the realistic case where institutions have very different data.</li>
              <li><strong>Experiment 5 — Privacy:</strong> adding differential privacy at five strengths and measuring the cost.</li>
              <li><strong>Experiment 6 — Drift:</strong> detecting a sudden new fraud pattern and retraining automatically.</li>
            </ul>
            <Callout type="tip">
              In a hurry? Skip to <a href="#auto">Section 11</a> to launch all experiments with one script,
              or visit the <Link href="/results">Results page</Link> to see the numbers without running anything.
            </Callout>
          </Section>

          <Section id="requirements" title="1. Machine requirements">
            <ul>
              <li><strong>Operating system:</strong> macOS, Linux (Ubuntu 20.04+), or Windows 10/11.</li>
              <li><strong>Python:</strong> version <strong>3.11</strong> specifically. PyTorch does not yet support 3.13, and 3.12 can cause dependency issues.</li>
              <li><strong>RAM:</strong> 16 GB minimum.</li>
              <li><strong>Storage:</strong> at least 10 GB free (datasets total ~620 MB; the rest is dependencies).</li>
            </ul>
            <p>Check your Python version:</p>
            <CodeBlock code={`python3.11 --version
# should print: Python 3.11.x`} />
            <Callout type="info">
              On macOS, install Python 3.11 with <code>brew install python@3.11</code>. On Windows,
              download it from python.org and tick &quot;Add to PATH&quot; during install.
            </Callout>
          </Section>

          <Section id="setup" title="2. Install the code">
            <p>Download the <code>fedfraud</code> package (see the <Link href="/resources">Resources page</Link>), then create an isolated environment and install everything:</p>
            <CodeBlock code={`cd code/fedfraud

# Create and activate a virtual environment with Python 3.11
python3.11 -m venv .venv
source .venv/bin/activate          # macOS/Linux
# .venv\\Scripts\\activate           # Windows

# Install the package and all dependencies
pip install -e ".[dev]"`} />
            <p>This installs Flower (federated learning), PyTorch (neural networks), XGBoost, scikit-learn, imbalanced-learn (SMOTE), River (ADWIN drift detection), MLflow (experiment tracking), and supporting libraries.</p>
            <Callout type="warn">
              <strong>macOS only:</strong> XGBoost needs the OpenMP runtime. If you see a
              <code>libomp.dylib</code> error, run <code>brew install libomp</code> once.
            </Callout>
            <Callout type="warn">
              If you hit <code>RuntimeError: Numpy is not available</code>, your NumPy is too new for
              PyTorch 2.2. Fix it with <code>pip install &quot;numpy&lt;2.0&quot;</code> (this is already pinned in the package).
            </Callout>
          </Section>

          <Section id="data" title="3. Get the datasets">
            <h3>PaySim (Kaggle)</h3>
            <ol>
              <li>Create a free account at <a href="https://www.kaggle.com" target="_blank" rel="noreferrer">kaggle.com</a>.</li>
              <li>Go to <strong>Settings → API → Create New Token</strong>. This downloads <code>kaggle.json</code>.</li>
              <li>Place it and download the dataset:</li>
            </ol>
            <CodeBlock code={`mkdir -p ~/.kaggle && cp ~/Downloads/kaggle.json ~/.kaggle/
chmod 600 ~/.kaggle/kaggle.json

kaggle datasets download -d ealaxi/paysim1 -p data/paysim/ --unzip
mv data/paysim/PS_*.csv data/paysim/paysim.csv`} />
            <h3>MoMTSim (Mendeley — free, no account)</h3>
            <p>Download the smaller CSV directly:</p>
            <CodeBlock code={`mkdir -p data/momtsim
curl -L "https://data.mendeley.com/public-files/datasets/zhj366m53p/files/57c2ed32-a9b6-4af8-9510-9b064625d5d7/file_downloaded" \\
  -o data/momtsim/momtsim.csv`} />
            <p>Your folder should now look like this:</p>
            <CodeBlock lang="text" code={`code/fedfraud/
└── data/
    ├── paysim/paysim.csv      (471 MB, 6.36M rows)
    └── momtsim/momtsim.csv    (149 MB, 1.72M rows)`} />
          </Section>

          <Section id="smoke" title="4. Smoke test (under 5 minutes)">
            <p>Before running the heavy experiments, confirm everything works with a tiny run:</p>
            <CodeBlock code={`python scripts/run_centralised.py --config configs/smoke.yaml`} />
            <p>If it prints F1 / AUPRC / MCC numbers and saves a <code>results.json</code>, your installation is correct.</p>
          </Section>

          <Section id="exp1" title="5. Experiment 1 — Centralised baseline">
            <p>Trains XGBoost and an MLP on the full pooled dataset — the performance ceiling.</p>
            <CodeBlock code={`python scripts/run_centralised.py \\
  --dataset paysim --data-path data/paysim/paysim.csv \\
  --seeds 42 1337 2025 7 31415 \\
  --output-dir results/exp1_centralised_paysim

# Repeat for MoMTSim:
python scripts/run_centralised.py \\
  --dataset momtsim --data-path data/momtsim/momtsim.csv \\
  --seeds 42 1337 2025 7 31415 \\
  --output-dir results/exp1_centralised_momtsim`} />
            <Callout type="tip">
              On a CPU-only laptop, add <code>--max-rows 1700000</code> to subsample large datasets and keep
              training times reasonable, exactly as done in the thesis.
            </Callout>
          </Section>

          <Section id="exp2" title="6. Experiment 2 — Siloed baseline">
            <p>Each of 10 virtual institutions trains alone — the performance floor.</p>
            <CodeBlock code={`python scripts/run_centralised.py \\
  --dataset paysim --data-path data/paysim/paysim.csv \\
  --mode siloed --n-clients 10 \\
  --seeds 42 1337 2025 \\
  --max-rows 1700000 \\
  --output-dir results/exp2_siloed_paysim`} />
          </Section>

          <Section id="exp3" title="7. Experiment 3 — Federated IID">
            <p>The federated system on evenly-distributed data. Compare the two aggregation strategies:</p>
            <CodeBlock code={`# FedAvg
python scripts/run_federated.py --config configs/federated_iid.yaml \\
  --dataset paysim --data-path data/paysim/paysim.csv \\
  --aggregation fedavg --n-rounds 5 --max-rows 400000 \\
  --seeds 42 --output-dir results/exp3_iid_fedavg_paysim

# FedProx
python scripts/run_federated.py --config configs/federated_iid.yaml \\
  --dataset paysim --data-path data/paysim/paysim.csv \\
  --aggregation fedprox --mu 0.01 --n-rounds 5 --max-rows 400000 \\
  --seeds 42 --output-dir results/exp3_iid_fedprox_paysim`} />
          </Section>

          <Section id="exp4" title="8. Experiment 4 — Federated Non-IID">
            <p>The realistic case: data is split heterogeneously with a Dirichlet distribution (α = 0.3).</p>
            <CodeBlock code={`python scripts/run_federated.py --config configs/federated_non_iid.yaml \\
  --dataset paysim --data-path data/paysim/paysim.csv \\
  --aggregation fedprox --mu 0.01 --n-rounds 5 --max-rows 400000 \\
  --seeds 42 --output-dir results/exp4_noniid_fedprox_paysim`} />
            <Callout type="info">
              This is where FedProx is expected to outperform FedAvg — the proximal term keeps each
              institution&apos;s model from drifting too far when their data looks very different.
            </Callout>
          </Section>

          <Section id="exp5" title="9. Experiment 5 — Privacy-utility trade-off">
            <p>Run the best federated model at five privacy levels to trace the cost of privacy:</p>
            <CodeBlock code={`for eps in 0.1 1 5 10; do
  python scripts/run_federated.py --config configs/federated_non_iid.yaml \\
    --dataset paysim --data-path data/paysim/paysim.csv \\
    --aggregation fedprox --mu 0.01 \\
    --dp --epsilon $eps --delta 1e-5 \\
    --n-rounds 5 --max-rows 400000 \\
    --seeds 42 --output-dir results/exp5_dp_eps\${eps}_paysim
done`} />
            <p>The ε = ∞ (no privacy) point is simply your Experiment 4 FedProx result.</p>
          </Section>

          <Section id="exp6" title="10. Experiment 6 — Drift detection">
            <p>Inject a sudden new fraud pattern mid-stream and measure how fast ADWIN detects it and the system recovers:</p>
            <CodeBlock code={`python scripts/run_drift_experiment.py \\
  --dataset paysim --data-path data/paysim/paysim.csv \\
  --seeds 42 --max-rows 400000 \\
  --output-dir results/exp6_drift_paysim`} />
          </Section>

          <Section id="auto" title="11. Run everything with one script">
            <p>The repository ships with a master script that runs Experiments 2–6 on both datasets, in parallel pairs, with the exact speed-optimised settings used in the thesis:</p>
            <CodeBlock code={`bash run_all_experiments.sh
# progress is written to results/master_run.log`} />
            <p>Track experiment metrics live in the MLflow dashboard (run in a second terminal):</p>
            <CodeBlock code={`mlflow ui      # then open http://localhost:5000`} />
          </Section>

          <Section id="troubleshoot" title="12. Troubleshooting">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-slate-100 text-left">
                  <th className="p-2 border border-slate-200">Symptom</th>
                  <th className="p-2 border border-slate-200">Fix</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className="p-2 border border-slate-200"><code>libomp.dylib</code> not loaded</td><td className="p-2 border border-slate-200">macOS: <code>brew install libomp</code></td></tr>
                <tr><td className="p-2 border border-slate-200"><code>Numpy is not available</code></td><td className="p-2 border border-slate-200"><code>pip install &quot;numpy&lt;2.0&quot;</code></td></tr>
                <tr><td className="p-2 border border-slate-200"><code>No distribution for torch</code></td><td className="p-2 border border-slate-200">You&apos;re on Python 3.13 — recreate the venv with 3.11</td></tr>
                <tr><td className="p-2 border border-slate-200">Training seems stuck on large data</td><td className="p-2 border border-slate-200">Add <code>--max-rows 400000</code> to subsample</td></tr>
                <tr><td className="p-2 border border-slate-200"><code>RMSNorm</code> AttributeError (DP)</td><td className="p-2 border border-slate-200">The package uses a built-in DP-SGD; no Opacus needed</td></tr>
              </tbody>
            </table>
            <Callout type="tip">
              Once your numbers are in <code>results/</code>, head to the{" "}
              <Link href="/results">Results page</Link> to compare them against the reference values.
            </Callout>
          </Section>
        </div>
      </div>
    </div>
  );
}
