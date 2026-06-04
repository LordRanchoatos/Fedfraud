import Link from "next/link";

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="text-3xl sm:text-4xl font-bold text-white">{value}</div>
      <div className="text-sm text-brand-200 mt-1">{label}</div>
    </div>
  );
}

function Card({ href, icon, title, desc, cta }: { href: string; icon: string; title: string; desc: string; cta: string }) {
  return (
    <Link href={href} className="group block rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg hover:border-brand-300 transition">
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-brand-700">{title}</h3>
      <p className="text-sm text-slate-600 leading-relaxed mb-4">{desc}</p>
      <span className="text-sm font-semibold text-brand-600 group-hover:underline">{cta} →</span>
    </Link>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-950 via-brand-900 to-brand-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28">
          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-600/40 text-brand-100 text-xs font-medium mb-5">
              Postgraduate Thesis · Federated Learning · Fraud Detection
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-5">
              Privacy-Preserving Fraud Detection for African Mobile Money
            </h1>
            <p className="text-lg text-brand-100 leading-relaxed mb-8">
              A complete, reproducible federated learning framework that lets banks and
              mobile-money operators train a shared fraud-detection model{" "}
              <strong className="text-white">without ever sharing their customers&apos; raw transaction data</strong>.
              Explore the science, replicate every experiment, or try the live demo — no coding required.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/demo" className="px-6 py-3 rounded-lg bg-brand-500 hover:bg-brand-400 font-semibold transition">
                Try the Live Demo
              </Link>
              <Link href="/documentation" className="px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 font-semibold transition">
                Read the Tutorial
              </Link>
            </div>
          </div>
        </div>
        <div className="border-t border-brand-800/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
            <Stat value="0.99" label="Centralised AUPRC (PaySim, XGBoost)" />
            <Stat value="6" label="Controlled Experiments" />
            <Stat value="2" label="Benchmark Datasets" />
            <Stat value="10" label="Simulated Institutions" />
          </div>
        </div>
      </section>

      {/* What is this */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">The problem, in plain language</h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              Mobile money platforms like M-Pesa, MTN MoMo and Airtel Money move billions
              across Africa every year. Fraud is a constant threat — but the data needed to
              catch it is locked inside separate companies who legally and competitively
              <em> cannot</em> pool their transaction records.
            </p>
            <p className="text-slate-700 leading-relaxed">
              <strong>Federated learning</strong> solves this. Each institution trains a model
              on its own private data and shares only the <em>learned patterns</em> (model
              weights) — never the raw transactions. A central server averages these patterns
              into one strong, shared fraud detector. This project builds that system end-to-end
              and proves it works.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-900 text-slate-100 p-6">
            <div className="text-sm font-mono text-slate-400 mb-3">// How federation works, each round</div>
            <ol className="space-y-3 text-sm">
              <li className="flex gap-3"><span className="text-brand-400 font-bold">1.</span> Server sends the current global model to all 10 institutions</li>
              <li className="flex gap-3"><span className="text-brand-400 font-bold">2.</span> Each trains locally on its <em>private</em> transactions</li>
              <li className="flex gap-3"><span className="text-brand-400 font-bold">3.</span> Only the updated weights travel back — raw data never moves</li>
              <li className="flex gap-3"><span className="text-brand-400 font-bold">4.</span> Server averages all updates into an improved global model</li>
              <li className="flex gap-3"><span className="text-brand-400 font-bold">5.</span> Repeat until the shared detector converges</li>
            </ol>
          </div>
        </div>
      </section>

      {/* Navigation cards */}
      <section className="bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <h2 className="text-2xl font-bold text-slate-900 mb-2 text-center">Where would you like to start?</h2>
          <p className="text-slate-600 text-center mb-10">Whether you&apos;re a researcher, an engineer, or simply curious — there&apos;s a path for you.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card href="/documentation" icon="📘" title="Replication Tutorial" desc="A complete, beginner-friendly, step-by-step guide to reproduce every experiment from scratch — even with no prior ML experience." cta="Start the tutorial" />
            <Card href="/results" icon="📊" title="Experiment Results" desc="Every number from all six experiments, on both datasets, with interactive charts and plain-English explanations." cta="View results" />
            <Card href="/demo" icon="🧪" title="Live Demo" desc="Score a transaction for fraud, watch federated training in action, and explore the privacy trade-off — all in your browser." cta="Open the demo" />
            <Card href="/resources" icon="📦" title="Resources &amp; Code" desc="Download the full codebase, datasets, raw results, and thesis documents needed for successful replication." cta="Get the files" />
          </div>
        </div>
      </section>

      {/* Audience split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-slate-200 p-8 bg-white">
            <h3 className="text-xl font-bold text-slate-900 mb-3">👩‍💻 For technical readers</h3>
            <p className="text-slate-700 leading-relaxed mb-4">
              A runnable Python package (<code className="bg-slate-100 px-1 rounded text-brand-700">fedfraud</code>) implementing
              FedAvg/FedProx via Flower, DP-SGD privacy, ADWIN drift detection, and MLflow tracking — with a
              one-command reproduction script.
            </p>
            <Link href="/documentation" className="text-brand-600 font-semibold hover:underline">Jump to the setup guide →</Link>
          </div>
          <div className="rounded-2xl border border-slate-200 p-8 bg-white">
            <h3 className="text-xl font-bold text-slate-900 mb-3">🧑‍🤝‍🧑 For non-technical readers</h3>
            <p className="text-slate-700 leading-relaxed mb-4">
              No jargon required. The live demo lets you act as a fraud analyst, see exactly why a transaction
              looks suspicious, and understand the privacy-versus-accuracy balance through interactive sliders.
            </p>
            <Link href="/demo" className="text-brand-600 font-semibold hover:underline">Experience the demo →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
