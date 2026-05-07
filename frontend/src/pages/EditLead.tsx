import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import LeadForm from "../components/LeadForm";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";
import { getLead, updateLead } from "../services/leads";
import { emptyLeadForm } from "../types/lead";
import type { LeadFormData } from "../types/lead";

function EditLead() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();
  const [form, setForm] = useState<LeadFormData>(emptyLeadForm);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token || !id) {
      return;
    }

    getLead(token, id)
      .then((lead) => {
        setForm({
          lead_name: lead.lead_name,
          company_name: lead.company_name,
          email: lead.email,
          phone_number: lead.phone_number,
          lead_source: lead.lead_source,
          assigned_salesperson: lead.assigned_salesperson,
          status: lead.status,
          estimated_deal_value: lead.estimated_deal_value,
        });
      })
      .catch(() => setError("Could not load lead for editing."))
      .finally(() => setLoading(false));
  }, [id, token]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();

    if (!token || !id) {
      return;
    }

    try {
      await updateLead(token, id, form);
      navigate("/leads");
    } catch {
      setError("Could not update lead. Check all required fields.");
    }
  }

  return (
    <main className="app-page">
      <Navbar />
      <div className="app-layout">
        <Sidebar />

        <section className="form-screen">
          <Link to="/leads">Back to leads</Link>
          <div className="form-screen-header">
            <h2>Edit Lead</h2>
            {error && <p className="error">{error}</p>}
          </div>

          {loading ? (
            <p>Loading lead...</p>
          ) : (
            <LeadForm
              form={form}
              isEditing
              onChange={setForm}
              onSubmit={handleSubmit}
              onCancel={() => navigate("/leads")}
            />
          )}
        </section>
      </div>
    </main>
  );
}

export default EditLead;
