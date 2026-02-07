export default function Header() {
  return (
    <header style={styles.header}>
      <h3>📊 Analytics Dashboard</h3>
      <div style={styles.right}>
        <span>🔔</span>
        <span>👤 Admin</span>
      </div>
    </header>
  );
}

const styles = {
  header: {
    height: "64px",
    background: "#020617",
    color: "#f9fafb",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 24px",
    borderBottom: "1px solid #1f2937",
  },
  right: {
    display: "flex",
    gap: "16px",
  },
};
