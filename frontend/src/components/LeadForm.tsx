import type { FormEvent } from "react";
import { leadSources, leadStatuses } from "../types/lead";
import type { LeadFormData } from "../types/lead";

type LeadFormProps = {
  form: LeadFormData;
  isEditing: boolean;
  onChange: (form: LeadFormData) => void;
  onSubmit: (event: FormEvent) => void;
  onCancel: () => void;
};

function LeadForm({ form, isEditing, onChange, onSubmit, onCancel }: LeadFormProps) {
  return (
    <form className="lead-form card" onSubmit={onSubmit}>
      <h2>{isEditing ? "Edit Lead" : "Create Lead"}</h2>

      <label>
        Lead Name
        <input required value={form.lead_name} onChange={(event) => onChange({ ...form, lead_name: event.target.value })} />
      </label>

      <label>
        Company Name
        <input required value={form.company_name} onChange={(event) => onChange({ ...form, company_name: event.target.value })} />
      </label>

      <label>
        Email
        <input required type="email" value={form.email} onChange={(event) => onChange({ ...form, email: event.target.value })} />
      </label>

      <label>
        Phone Number
        <input
          required
          value={form.phone_number}
          onChange={(event) => onChange({ ...form, phone_number: event.target.value })}
        />
      </label>

      <label>
        Lead Source
        <select value={form.lead_source} onChange={(event) => onChange({ ...form, lead_source: event.target.value as LeadFormData["lead_source"] })}>
          {leadSources.map((source) => (
            <option key={source}>{source}</option>
          ))}
        </select>
      </label>

      <label>
        Assigned Salesperson
        <input
          required
          value={form.assigned_salesperson}
          onChange={(event) => onChange({ ...form, assigned_salesperson: event.target.value })}
        />
      </label>

      <label>
        Status
        <select value={form.status} onChange={(event) => onChange({ ...form, status: event.target.value as LeadFormData["status"] })}>
          {leadStatuses.map((status) => (
            <option key={status}>{status}</option>
          ))}
        </select>
      </label>

      <label>
        Estimated Deal Value
        <input
          required
          min="0"
          type="number"
          value={form.estimated_deal_value}
          onChange={(event) => onChange({ ...form, estimated_deal_value: event.target.value })}
        />
      </label>

      <button type="submit">{isEditing ? "Update Lead" : "Create Lead"}</button>

      <button className="button-secondary" type="button" onClick={onCancel}>
        Cancel
      </button>
    </form>
  );
}

export default LeadForm;
