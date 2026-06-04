function DownloadCard({ title, desc, href, size, icon, external }: { title: string; desc: string; href: string; size?: string; icon: string; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : { download: true })}
      className="group flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 hover:border-brand-300 hover:shadow-md transition"
    >
      <div className="text-3xl shrink-0">{icon}</div>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-slate-900 group-hover:text-brand-700">{title}</h3>
          {size && <span className="text-xs text-slate-400 font-mono">{size}</span>}
          {external && <span className="text-xs text-slate-400">↗ external</span>}
        </div>
        <p className="text-sm text-slate-600 mt-1">{desc}</p>
      </div>
      <div className="text-brand-500 self-center text-xl">{external ? "↗" : "↓"}</div>
    </a>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="text-xl font-bold text-slate-900 mb-4">{title}</h2>
      <div className="grid gap-3">{children}</div>
    </section>
  );
}

export default function Resources() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3">Resources &amp; Downloads</h1>
      <p className="text-lg text-slate-600 mb-10 max-w-3xl">
        Everything you need to replicate the study: the complete codebase, the datasets, the raw results,
        and the thesis documents. Start with the code and the tutorial, then bring in the datasets.
      </p>

      <Group title="💻 Code">
        <DownloadCard
          icon="📦"
          title="fedfraud — full Python package"
          desc="The complete, tested codebase: loaders, models (XGBoost, MLP, TabTransformer), FedAvg/FedProx, DP-SGD, ADWIN drift, all experiment scripts, configs, tests, and Docker files."
          href="/downloads/fedfraud-code.zip"
          size="ZIP"
        />
      </Group>

      <Group title="🗄️ Datasets">
        <DownloadCard
          icon="🧪"
          title="PaySim — sample (1,000 rows)"
          desc="A small slice to inspect the schema and try the loaders instantly. For the full 6.36M-row dataset, use the Kaggle link below."
          href="/downloads/paysim_sample_1000.csv"
          size="CSV"
        />
        <DownloadCard
          icon="🧪"
          title="MoMTSim — sample (1,000 rows)"
          desc="A small slice of the African mobile-money simulator dataset. The full 1.72M-row file is on Mendeley below."
          href="/downloads/momtsim_sample_1000.csv"
          size="CSV"
        />
        <DownloadCard
          icon="🔗"
          title="PaySim — full dataset (Kaggle)"
          desc="6,362,620 transactions. Requires a free Kaggle account. See the tutorial for the kaggle CLI command."
          href="https://www.kaggle.com/datasets/ealaxi/paysim1"
          external
        />
        <DownloadCard
          icon="🔗"
          title="MoMTSim — full dataset (Mendeley)"
          desc="1,720,181 transactions. Free, no account required."
          href="https://data.mendeley.com/datasets/zhj366m53p/2"
          external
        />
      </Group>

      <Group title="📊 Results">
        <DownloadCard
          icon="📈"
          title="All experiment results (JSON)"
          desc="The raw per-seed metrics and summaries for all six experiments on both datasets — exactly what powers the Results page."
          href="/downloads/all-results.json"
          size="JSON"
        />
      </Group>

      <Group title="📄 Thesis Documents">
        <DownloadCard icon="📘" title="Chapter 3 — Methodology (revised)" desc="The methodology aligned precisely to the experiments actually run: datasets, hardware, hyperparameters, and protocol." href="/downloads/chapter3_methodology_revised.docx" size="DOCX" />
        <DownloadCard icon="📗" title="Chapter 4 — Results" desc="Full write-up of all six experiments with analysis and discussion." href="/downloads/chapter4_results.docx" size="DOCX" />
        <DownloadCard icon="📙" title="Chapter 5 — Conclusion" desc="Findings, contributions, limitations, and future work." href="/downloads/chapter5_conclusion.docx" size="DOCX" />
        <DownloadCard icon="📕" title="Full thesis document" desc="The complete assembled thesis." href="/downloads/thesis_complete.docx" size="DOCX" />
        <DownloadCard icon="📑" title="Research proposal" desc="The original 25-page IEEE-referenced proposal." href="/downloads/thesis_proposal.docx" size="DOCX" />
      </Group>

      <div className="rounded-xl bg-brand-50 border border-brand-200 p-6 mt-10">
        <h3 className="font-bold text-slate-900 mb-2">Recommended replication order</h3>
        <ol className="list-decimal pl-5 space-y-1 text-sm text-slate-700">
          <li>Download <strong>fedfraud-code.zip</strong> and follow the <a href="/documentation" className="text-brand-600 underline">tutorial</a> to install it.</li>
          <li>Grab the <strong>full datasets</strong> from Kaggle and Mendeley.</li>
          <li>Run the smoke test, then the six experiments (or the one-command master script).</li>
          <li>Compare your <code className="bg-white px-1 rounded">results/</code> against the <a href="/results" className="text-brand-600 underline">reference results</a> or the downloadable JSON.</li>
        </ol>
      </div>
    </div>
  );
}
