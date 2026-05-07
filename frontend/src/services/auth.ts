import api from "./api";
import type { LoginCredentials, LoginResponse } from "../types/auth";

export async function loginUser(credentials: LoginCredentials) {
  const response = await api.post<LoginResponse>("/token/", {
    username: credentials.email,
    password: credentials.password,
  });

  return response.data;
}
