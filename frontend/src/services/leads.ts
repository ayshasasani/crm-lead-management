import api, { authHeader } from "./api";
import type { Lead, LeadFormData, LeadNote, LeadStatus } from "../types/lead";

export type LeadFilters = {
  status?: string;
  lead_source?: string;
  assigned_salesperson?: string;
  search?: string;
};

export async function getLeads(token: string, filters: LeadFilters = {}) {
  const response = await api.get<Lead[]>("/leads/", {
    headers: authHeader(token),
    params: filters,
  });

  return response.data;
}

export async function getLead(token: string, id: string) {
  const response = await api.get<Lead>(`/leads/${id}/`, {
    headers: authHeader(token),
  });

  return response.data;
}

export async function createLead(token: string, lead: LeadFormData) {
  const response = await api.post<Lead>("/leads/", lead, {
    headers: authHeader(token),
  });

  return response.data;
}

export async function updateLead(token: string, id: number | string, lead: LeadFormData) {
  const response = await api.put<Lead>(`/leads/${id}/`, lead, {
    headers: authHeader(token),
  });

  return response.data;
}

export async function updateLeadStatus(token: string, id: number, status: LeadStatus) {
  const response = await api.patch<Lead>(
    `/leads/${id}/`,
    { status },
    {
      headers: authHeader(token),
    },
  );

  return response.data;
}

export async function deleteLead(token: string, id: number) {
  await api.delete(`/leads/${id}/`, {
    headers: authHeader(token),
  });
}

export async function getLeadNotes(token: string, leadId: number | string) {
  const response = await api.get<LeadNote[]>(`/leads/${leadId}/notes/`, {
    headers: authHeader(token),
  });

  return response.data;
}

export async function createLeadNote(token: string, leadId: number | string, content: string) {
  const response = await api.post<LeadNote>(
    `/leads/${leadId}/notes/`,
    { content },
    {
      headers: authHeader(token),
    },
  );

  return response.data;
}
