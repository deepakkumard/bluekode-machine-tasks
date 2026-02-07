export default function KpiCards({ data }) {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  const avg = data.length ? Math.round(total / data.length) : 0;

  return (
    <div style={styles.grid}>
      <Card title="Total Items" value={data.length} />
      <Card title="Total Value" value={total} />
      <Card title="Average Value" value={avg} />
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div style={styles.card}>
      <p style={styles.label}>{title}</p>
      <h2 style={styles.value}>{value}</h2>
    </div>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "16px",
    marginBottom: "24px",
  },
  card: {
    background: "#111827",
    border: "1px solid #1f2937",
    borderRadius: "10px",
    padding: "20px",
  },
  label: {
    color: "#9ca3af",
    fontSize: "14px",
  },
  value: {
    color: "#f9fafb",
    marginTop: "8px",
  },
};
