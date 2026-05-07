import { Link } from "react-router-dom";
import { formatCurrency } from "../utils/helpers";
import { leadStatuses } from "../types/lead";
import type { Lead, LeadStatus } from "../types/lead";

type LeadTableProps = {
  leads: Lead[];
  onDelete: (id: number) => void;
  onStatusChange: (lead: Lead, status: LeadStatus) => void;
};

function LeadTable({ leads, onDelete, onStatusChange }: LeadTableProps) {
  if (leads.length === 0) {
    return <p className="empty-state">No leads found.</p>;
  }

  return (
    <div className="lead-table">
      {leads.map((lead) => (
        <article className="lead-row" key={lead.id}>
          <div>
            <h3>{lead.lead_name}</h3>
            <p>
              {lead.company_name} | {lead.email} | {lead.phone_number}
            </p>
            <p>
              {lead.lead_source} | {lead.assigned_salesperson} | {formatCurrency(lead.estimated_deal_value)}
            </p>
          </div>

          <div className="lead-row__actions">
            <select value={lead.status} onChange={(event) => onStatusChange(lead, event.target.value as LeadStatus)}>
              {leadStatuses.map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>
            <Link to={`/leads/${lead.id}`}>Details</Link>
            <Link to={`/leads/${lead.id}/edit`}>
              Edit
            </Link>
            <button className="button-danger" type="button" onClick={() => onDelete(lead.id)}>
              Delete
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default LeadTable;
