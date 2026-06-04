export function Footer() {
  return (
    <footer className="bg-brand-950 text-brand-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid gap-8 md:grid-cols-3">
        <div>
          <div className="font-bold text-white text-lg mb-2">FedFraud</div>
          <p className="text-sm leading-relaxed text-brand-300">
            A Federated Learning Framework for Privacy-Preserving Fraudulent
            Transaction Detection in African Mobile Money Ecosystems.
          </p>
        </div>
        <div>
          <div className="font-semibold text-white mb-2">Explore</div>
          <ul className="space-y-1 text-sm">
            <li><a href="/documentation" className="hover:text-white">Replication Tutorial</a></li>
            <li><a href="/results" className="hover:text-white">Experiment Results</a></li>
            <li><a href="/demo" className="hover:text-white">Live Demo</a></li>
            <li><a href="/resources" className="hover:text-white">Downloads &amp; Code</a></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold text-white mb-2">Built With</div>
          <ul className="space-y-1 text-sm text-brand-300">
            <li>Flower · PyTorch · XGBoost</li>
            <li>Opacus-style DP-SGD · River ADWIN</li>
            <li>MLflow · scikit-learn</li>
            <li>PaySim &amp; MoMTSim datasets</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-brand-900 py-4 text-center text-xs text-brand-400">
        © {new Date().getFullYear()} FedFraud Thesis Project · For academic and educational use
      </div>
    </footer>
  );
}
