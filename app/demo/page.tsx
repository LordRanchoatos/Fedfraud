import { FraudScorer } from "@/components/demo/FraudScorer";
import { FederatedSim } from "@/components/demo/FederatedSim";
import { PrivacySlider } from "@/components/demo/PrivacySlider";
import { DriftDemo } from "@/components/demo/DriftDemo";

function DemoSection({ n, title, lede, children }: { n: string; title: string; lede: string; children: React.ReactNode }) {
  return (
    <section className="mb-16">
      <div className="flex items-center gap-3 mb-2">
        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-brand-600 text-white text-sm font-bold">{n}</span>
        <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
      </div>
      <p className="text-slate-600 mb-6 max-w-3xl">{lede}</p>
      {children}
    </section>
  );
}

export default function Demo() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-12">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3">Live Demo</h1>
        <p className="text-lg text-slate-600 max-w-3xl leading-relaxed">
          Four interactive demonstrations — no installation, no coding. Everything runs in your browser.
          Whether you&apos;re an engineer or a curious newcomer, you can <em>see</em> and <em>feel</em> how
          the system works.
        </p>
      </div>

      <DemoSection
        n="1"
        title="Score a transaction for fraud"
        lede="Step into the shoes of a fraud analyst. Build any transaction — or load a ready-made example — and watch the model assign a risk score and explain its reasoning in plain language."
      >
        <FraudScorer />
      </DemoSection>

      <DemoSection
        n="2"
        title="Watch federated learning happen"
        lede="Press play and watch ten institutions train privately and send only their model weights to a central server, which averages them into a shared fraud detector. The raw data never moves."
      >
        <FederatedSim />
      </DemoSection>

      <DemoSection
        n="3"
        title="Explore the privacy trade-off"
        lede="Differential privacy adds mathematical noise to protect individual customers. Slide through five privacy strengths and watch how little detection accuracy is actually sacrificed."
      >
        <PrivacySlider />
      </DemoSection>

      <DemoSection
        n="4"
        title="See drift detection in action"
        lede="Fraud tactics change over time. Stream a sequence of transactions where a new fraud pattern suddenly appears, and watch the ADWIN monitor detect the shift and trigger automatic retraining."
      >
        <DriftDemo />
      </DemoSection>

      <div className="rounded-2xl bg-gradient-to-br from-brand-950 to-brand-800 text-white p-8 text-center">
        <h3 className="text-xl font-bold mb-2">Want to run the real thing?</h3>
        <p className="text-brand-100 mb-5 max-w-2xl mx-auto">
          These demos illustrate the concepts. The full Python framework reproduces every result on real data.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <a href="/documentation" className="px-5 py-2.5 rounded-lg bg-brand-500 hover:bg-brand-400 font-semibold">Follow the tutorial</a>
          <a href="/resources" className="px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 font-semibold">Download the code</a>
        </div>
      </div>
    </div>
  );
}
