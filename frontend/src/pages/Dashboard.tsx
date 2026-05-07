import { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";
import { getDashboardStats } from "../services/dashboard";
import type { DashboardStats } from "../types/dashboard";
import { formatCurrency } from "../utils/helpers";
import "../styles/dashboard.css";

function Dashboard() {
  const { token } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) {
      return;
    }

    getDashboardStats(token)
      .then(setStats)
      .catch(() => setError("Could not load dashboard data."));
  }, [token]);

  const metrics = useMemo(() => {
    if (!stats) {
      return [];
    }

    return [
      ["Total Leads", stats.total_leads],
      ["New Leads", stats.new_leads],
      ["Qualified Leads", stats.qualified_leads],
      ["Won Leads", stats.won_leads],
      ["Lost Leads", stats.lost_leads],
      ["Total Estimated Value", formatCurrency(stats.total_estimated_deal_value)],
      ["Won Deal Value", formatCurrency(stats.total_won_deal_value)],
    ];
  }, [stats]);

  return (
    <main className="app-page">
      <Navbar />
      <div className="app-layout">
        <Sidebar />
        <section className="content-panel">
          <h2>Dashboard</h2>
          {error && <p className="error">{error}</p>}

          <div className="dashboard-grid">
            {metrics.map(([label, value]) => (
              <article className="metric-card" key={label}>
                <p>{label}</p>
                <strong>{value}</strong>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default Dashboard;
