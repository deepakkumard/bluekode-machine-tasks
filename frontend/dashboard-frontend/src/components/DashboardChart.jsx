import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function DashboardChart({ data }) {
  // group data by category
  const chartData = Object.values(
    data.reduce((acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = {
          category: item.category,
          totalValue: 0,
        };
      }
      acc[item.category].totalValue += item.value;
      return acc;
    }, {})
  );

  return (
    <div style={styles.card}>
      <h3 style={styles.title}>Category-wise Value</h3>

      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={chartData}>
          <XAxis dataKey="category" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="totalValue" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

const styles = {
  card: {
    background: "#111827",
    border: "1px solid #1f2937",
    borderRadius: "8px",
    padding: "16px",
    marginBottom: "20px",
  },
  title: {
    color: "#f9fafb",
    marginBottom: "12px",
  },
};
