import { AuthClient } from "@/lib/api-clients";
import { CreatePayload } from "./types";


export async function getProject(id: string) {
  const { data } = await AuthClient.get(`/projects/${id}`);
  return data;
}

export async function getProjects() {
  const { data } = await AuthClient.get("/projects");
  return data;
}

export async function createProject(payload: CreatePayload) {
  const { data } = await AuthClient.post("/projects", payload);
  return data;
}

export async function updateProject(id: string, payload: CreatePayload) {
  const { data } = await AuthClient.patch(`/projects/${id}`, payload);
  return data;
}

export async function softDeleteProject(id: string) {
  const { data } = await AuthClient.delete(`/projects/${id}`);
  return data;
}

export async function hardDeleteProject(id: string) {
  const { data } = await AuthClient.delete(`/projects/${id}/hard`);
  return data;
}
