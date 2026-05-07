import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";
import { createLeadNote, getLead, getLeadNotes } from "../services/leads";
import type { Lead, LeadNote } from "../types/lead";
import { formatCurrency, formatDate } from "../utils/helpers";

function LeadDetails() {
  const { id } = useParams();
  const { token } = useAuth();
  const [lead, setLead] = useState<Lead | null>(null);
  const [notes, setNotes] = useState<LeadNote[]>([]);
  const [noteContent, setNoteContent] = useState("");
  const [error, setError] = useState("");
  const [noteError, setNoteError] = useState("");

  async function loadLeadDetails() {
    if (!token || !id) {
      return;
    }

    try {
      const [leadData, noteData] = await Promise.all([getLead(token, id), getLeadNotes(token, id)]);
      setLead(leadData);
      setNotes(noteData);
    } catch {
      setError("Could not load lead details.");
    }
  }

  useEffect(() => {
    loadLeadDetails();
  }, [id, token]);

  async function handleAddNote(event: FormEvent) {
    event.preventDefault();

    if (!token || !id || !noteContent.trim()) {
      return;
    }

    try {
      setNoteError("");
      await createLeadNote(token, id, noteContent.trim());
      setNoteContent("");
      const updatedNotes = await getLeadNotes(token, id);
      setNotes(updatedNotes);
    } catch {
      setNoteError("Could not add note.");
    }
  }

  return (
    <main className="app-page">
      <Navbar />
      <div className="app-layout">
        <Sidebar />
        <section className="content-panel">
          <Link to="/leads">Back to leads</Link>
          {error && <p className="error">{error}</p>}
          {!lead && !error && <p>Loading lead...</p>}

          {lead && (
            <article className="card detail-card">
              <h2>{lead.lead_name}</h2>
              <p>Company: {lead.company_name}</p>
              <p>Email: {lead.email}</p>
              <p>Phone: {lead.phone_number}</p>
              <p>Source: {lead.lead_source}</p>
              <p>Assigned to: {lead.assigned_salesperson}</p>
              <p>Status: {lead.status}</p>
              <p>Estimated value: {formatCurrency(lead.estimated_deal_value)}</p>
              <p>Created: {formatDate(lead.created_at)}</p>
              <p>Last updated: {formatDate(lead.updated_at)}</p>
            </article>
          )}

          {lead && (
            <section className="card notes-card">
              <div className="section-header">
                <div>
                  <h2>Notes</h2>
                  <p className="muted-text">Track calls, emails, meetings, and follow-ups for this lead.</p>
                </div>
              </div>

              <form className="note-form" onSubmit={handleAddNote}>
                <label>
                  Add Note
                  <textarea
                    required
                    rows={4}
                    value={noteContent}
                    placeholder="Example: Called the lead and scheduled a follow-up for next week."
                    onChange={(event) => setNoteContent(event.target.value)}
                  />
                </label>
                {noteError && <p className="error">{noteError}</p>}
                <button type="submit">Add Note</button>
              </form>

              <div className="notes-list">
                {notes.length === 0 && <p className="empty-state">No notes yet.</p>}
                {notes.map((note) => (
                  <article className="note-item" key={note.id}>
                    <p>{note.content}</p>
                    <small>
                      Added by {note.created_by} on {formatDate(note.created_at)}
                    </small>
                  </article>
                ))}
              </div>
            </section>
          )}
        </section>
      </div>
    </main>
  );
}

export default LeadDetails;
