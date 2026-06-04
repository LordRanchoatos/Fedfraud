# FedFraud Documentation Website

A Next.js site that documents, teaches, and demonstrates the federated learning
fraud-detection thesis project.

## Pages

| Route | Purpose |
|---|---|
| `/` | Overview for both technical and non-technical visitors |
| `/documentation` | Complete step-by-step replication tutorial (12 sections) |
| `/results` | All six experiments' results with interactive charts |
| `/demo` | Four browser-based interactive demos (no install needed) |
| `/resources` | Downloads: code, datasets, results, thesis documents |

## Live demos (all client-side, no backend)

1. **Fraud scorer** — build a transaction, get a risk score with plain-English reasons
2. **Federated training** — animated 10-client / 5-round FedProx simulation
3. **Privacy slider** — explore the ε privacy-utility trade-off using real results
4. **Drift detection** — stream transactions and watch ADWIN catch a new fraud pattern

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build for production

```bash
npm run build
npm run start
```

## Deploy

This is a standard Next.js 14 app. Deploy to Vercel (recommended), Netlify, or any
Node host. For Vercel: push to a Git repo and import — zero configuration required.

## Updating results

The Results page and Privacy demo read from `lib/results.json`. Regenerate it from
the experiment outputs in `code/fedfraud/results/` if you re-run experiments.

Downloadable assets live in `public/downloads/`.
