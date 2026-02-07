export default function Sidebar() {
  return (
    <aside style={styles.sidebar}>
      <h4 style={styles.title}>Menu</h4>
      <NavItem label="Dashboard" active />
      <NavItem label="Reports" />
      <NavItem label="Settings" />
    </aside>
  );
}

function NavItem({ label, active }) {
  return (
    <div
      style={{
        ...styles.item,
        background: active ? "#1f2937" : "transparent",
      }}
    >
      {label}
    </div>
  );
}

const styles = {
  sidebar: {
    width: "220px",
    background: "#020617",
    color: "#9ca3af",
    padding: "24px",
    borderRight: "1px solid #1f2937",
  },
  title: {
    marginBottom: "20px",
    color: "#f9fafb",
  },
  item: {
    padding: "10px 12px",
    borderRadius: "6px",
    cursor: "pointer",
    marginBottom: "8px",
  },
};
