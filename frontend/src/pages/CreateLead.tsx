import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import LeadForm from "../components/LeadForm";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";
import { createLead } from "../services/leads";
import { emptyLeadForm } from "../types/lead";
import type { LeadFormData } from "../types/lead";

function CreateLead() {
  const navigate = useNavigate();
  const { token } = useAuth();
  const [form, setForm] = useState<LeadFormData>(emptyLeadForm);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();

    if (!token) {
      return;
    }

    try {
      await createLead(token, form);
      navigate("/leads");
    } catch {
      setError("Could not create lead. Check all required fields.");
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
            <h2>Create Lead</h2>
            {error && <p className="error">{error}</p>}
          </div>

          <LeadForm
            form={form}
            isEditing={false}
            onChange={setForm}
            onSubmit={handleSubmit}
            onCancel={() => navigate("/leads")}
          />
        </section>
      </div>
    </main>
  );
}

export default CreateLead;
