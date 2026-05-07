export type LeadStatus = "New" | "Contacted" | "Qualified" | "Proposal Sent" | "Won" | "Lost";

export type LeadSource = "Website" | "LinkedIn" | "Referral" | "Cold Email" | "Event";

export type Lead = {
  id: number;
  lead_name: string;
  company_name: string;
  email: string;
  phone_number: string;
  lead_source: LeadSource;
  assigned_salesperson: string;
  status: LeadStatus;
  estimated_deal_value: string;
  created_at: string;
  updated_at: string;
  notes_count?: number;
};

export type LeadNote = {
  id: number;
  lead: number;
  content: string;
  created_by: string;
  created_at: string;
};

export type LeadFormData = Omit<Lead, "id" | "created_at" | "updated_at">;

export const leadStatuses: LeadStatus[] = ["New", "Contacted", "Qualified", "Proposal Sent", "Won", "Lost"];

export const leadSources: LeadSource[] = ["Website", "LinkedIn", "Referral", "Cold Email", "Event"];

export const emptyLeadForm: LeadFormData = {
  lead_name: "",
  company_name: "",
  email: "",
  phone_number: "",
  lead_source: "Website",
  assigned_salesperson: "",
  status: "New",
  estimated_deal_value: "",
};
