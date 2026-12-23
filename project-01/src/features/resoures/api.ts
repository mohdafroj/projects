import { AuthClient } from "@/lib/api-clients";


export async function getRoles() {
  const { data } = await AuthClient.get("/roles");
  return data;
}

export async function createRole(payload: any) {
  const { data } = await AuthClient.post("/roles", payload);
  return data;
}

export async function updateRole(userId: string, payload: any) {
  const { data } = await AuthClient.patch(`/roles/${userId}`, payload);
  return data;
}

export async function softDeleteRole(userId: string) {
  const { data } = await AuthClient.delete(`/roles/${userId}`);
  return data;
}

export async function hardDeleteRole(userId: string) {
  const { data } = await AuthClient.delete(`/roles/${userId}/hard`);
  return data;
}
