export default function DashboardTable({ data }) {
  return (
    <table style={styles.table}>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Category</th>
          <th>Value</th>
          <th>Date</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item) => (
          <tr key={item.id}>
            <td>{item.id}</td>
            <td>{item.name}</td>
            <td>{item.category}</td>
            <td>{item.value}</td>
            <td>{new Date(item.date).toLocaleDateString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const styles = {
  table: {
    width: "100%",
    borderCollapse: "collapse",
    backgroundColor: "#ffffff",
    color: "#111827",
  },
  th: {
    backgroundColor: "#f3f4f6",
    textAlign: "left",
    padding: "10px",
  },
  td: {
    padding: "10px",
    borderBottom: "1px solid #e5e7eb",
  },
};

