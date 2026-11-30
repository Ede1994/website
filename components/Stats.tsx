type Stat = { value: number; label: string };

/** Render actual values on the server; no animation or JavaScript is required. */
export default function Stats({ stats }: { stats: Stat[] }) {
  return <div className="stats-grid">{stats.map((stat) => <div className="stat-card" key={stat.label}><span className="stat-value">{stat.value}</span><span className="stat-label">{stat.label}</span></div>)}</div>;
}
