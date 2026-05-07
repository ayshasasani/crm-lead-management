import api, { authHeader } from "./api";
import type { DashboardStats } from "../types/dashboard";

export async function getDashboardStats(token: string) {
  const response = await api.get<DashboardStats>("/dashboard/", {
    headers: authHeader(token),
  });

  return response.data;
}
