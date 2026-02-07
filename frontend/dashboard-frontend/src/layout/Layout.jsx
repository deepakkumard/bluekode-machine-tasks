import Header from "./Header";
import Sidebar from "./Sidebar";

export default function Layout({ children }) {
  return (
    <>
      <Header />
      <div style={styles.container}>
        <Sidebar />
        <main style={styles.content}>{children}</main>
      </div>
    </>
  );
}

const styles = {
  container: {
    display: "flex",
  },
  content: {
    flex: 1,
    padding: "20px",
    background: "#f9fafb",
    minHeight: "calc(100vh - 60px)",
  },
};
