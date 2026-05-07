import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import LeadTable from "../components/LeadTable";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";
import { deleteLead, getLeads, updateLeadStatus } from "../services/leads";
import { leadSources, leadStatuses } from "../types/lead";
import type { Lead, LeadStatus } from "../types/lead";
import "../styles/leads.css";

function Leads() {
  const { token } = useAuth();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [sourceFilter, setSourceFilter] = useState("");
  const [salespersonFilter, setSalespersonFilter] = useState("");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  async function loadLeads() {
    if (!token) {
      return;
    }

    try {
      const data = await getLeads(token, {
        status: statusFilter || undefined,
        lead_source: sourceFilter || undefined,
        assigned_salesperson: salespersonFilter || undefined,
        search: search || undefined,
      });
      setLeads(data);
    } catch {
      setError("Could not load leads.");
    }
  }

  useEffect(() => {
    loadLeads();
  }, [token, statusFilter, sourceFilter, salespersonFilter, search]);

  async function handleDelete(id: number) {
    if (!token || !window.confirm("Delete this lead?")) {
      return;
    }

    await deleteLead(token, id);
    await loadLeads();
  }

  async function handleStatusChange(lead: Lead, status: LeadStatus) {
    if (!token) {
      return;
    }

    await updateLeadStatus(token, lead.id, status);
    await loadLeads();
  }

  return (
    <main className="app-page">
      <Navbar />
      <div className="app-layout">
        <Sidebar />

        <section className="leads-page">
          <div className="card">
            <div className="section-header">
              <div>
                <h2>Leads</h2>
                {error && <p className="error">{error}</p>}
              </div>
              <Link className="button-link" to="/leads/new">
                Create Lead
              </Link>
            </div>

            <div className="filters">
              <input
                placeholder="Search name, company, or email"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
                <option value="">All statuses</option>
                {leadStatuses.map((status) => (
                  <option key={status}>{status}</option>
                ))}
              </select>
              <select value={sourceFilter} onChange={(event) => setSourceFilter(event.target.value)}>
                <option value="">All sources</option>
                {leadSources.map((source) => (
                  <option key={source}>{source}</option>
                ))}
              </select>
              <input
                placeholder="Assigned salesperson"
                value={salespersonFilter}
                onChange={(event) => setSalespersonFilter(event.target.value)}
              />
            </div>

            <LeadTable leads={leads} onDelete={handleDelete} onStatusChange={handleStatusChange} />
          </div>
        </section>
      </div>
    </main>
  );
}

export default Leads;
