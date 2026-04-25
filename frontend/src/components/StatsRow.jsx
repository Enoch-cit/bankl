import { fmtUsd } from "../App.jsx";

export default function StatsRow({ stats }) {
  if (!stats) return <div className="stats" style={{ minHeight: 92 }} />;
  const items = [
    {
      k: "Cleared",
      v: stats.clearedCount,
      amt: fmtUsd(stats.clearedAmount),
      color: "var(--cleared)",
    },
    {
      k: "Pending",
      v: stats.pendingCount,
      amt: fmtUsd(stats.pendingAmount),
      color: "var(--pending)",
    },
    {
      k: "Returned",
      v: stats.bouncedCount,
      amt: fmtUsd(stats.bouncedAmount),
      color: "var(--bounced)",
    },
    {
      k: "All checks",
      v: stats.total,
      amt: "Last 60 days",
      color: "var(--muted)",
    },
  ];
  return (
    <div className="stats">
      {items.map((it) => (
        <div key={it.k} className="stat">
          <div className="k">
            <span className="dot" style={{ background: it.color }} />
            {it.k}
          </div>
          <div className="v">{it.v}</div>
          <div className="amt">{it.amt}</div>
        </div>
      ))}
    </div>
  );
}
