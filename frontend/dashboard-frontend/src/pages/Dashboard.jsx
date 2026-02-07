import { useEffect, useState } from "react";
import { fetchDashboardData } from "../services/api";
import Filters from "../components/Filters";
import DashboardTable from "../components/DashboardTable";
import DashboardChart from "../components/DashboardChart";
import KpiCards from "../components/KpiCards";

export default function Dashboard() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const [filters, setFilters] = useState({
    category: "",
    search: "",
    minValue: "",
    maxValue: "",
  });

  const updateFilters = (updated) => {
    setFilters((prev) => ({ ...prev, ...updated }));
  };

  useEffect(() => {
    let active = true;

    setLoading(true);

    fetchDashboardData(filters)
      .then((res) => {
        if (active) {
          setData(res.data.items);
        }
      })
      .catch(() => {
        if (active) {
          setData([]);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [filters]);

  return (
    <>
      <KpiCards data={data} />

      <DashboardChart data={data} />

      <div style={styles.card}>
        <Filters filters={filters} onChange={updateFilters} />
      </div>

      <div style={styles.card}>
        {loading ? <p>Loading...</p> : <DashboardTable data={data} />}
      </div>
    </>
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
};
