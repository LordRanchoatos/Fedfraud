"use client";

import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from "recharts";

export function ComparisonChart({ data }: { data: { name: string; FedAvg: number; FedProx: number }[] }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data} margin={{ top: 10, right: 20, bottom: 30, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="name" tick={{ fontSize: 12 }} angle={-12} textAnchor="end" height={60} />
          <YAxis domain={[0, 0.7]} tick={{ fontSize: 12 }} />
          <Tooltip />
          <Legend />
          <Bar dataKey="FedAvg" fill="#94a3b8" radius={[4, 4, 0, 0]} />
          <Bar dataKey="FedProx" fill="#2563eb" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function PrivacyChart({
  paysim,
  momtsim,
}: {
  paysim: { eps: string; auprc: number }[];
  momtsim: { eps: string; auprc: number }[];
}) {
  const data = paysim.map((p, i) => ({
    eps: p.eps,
    PaySim: p.auprc,
    MoMTSim: momtsim[i]?.auprc,
  }));
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={data} margin={{ top: 10, right: 20, bottom: 10, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="eps" tick={{ fontSize: 12 }} label={{ value: "Privacy budget ε  (← stronger privacy)", position: "insideBottom", offset: -2, fontSize: 12 }} />
          <YAxis domain={[0, 0.6]} tick={{ fontSize: 12 }} label={{ value: "AUPRC", angle: -90, position: "insideLeft", fontSize: 12 }} />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="PaySim" stroke="#2563eb" strokeWidth={2} dot={{ r: 4 }} />
          <Line type="monotone" dataKey="MoMTSim" stroke="#16a34a" strokeWidth={2} dot={{ r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
