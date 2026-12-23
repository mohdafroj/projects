import { AuthClient } from "@/lib/api-clients";


export async function getUsers() {
  const { data } = await AuthClient.get("/users");
  return data;
}

export async function createUser(payload: any) {
  const { data } = await AuthClient.post("/users", payload);
  return data;
}

export async function updateUsers(userId: string, payload: any) {
  const { data } = await AuthClient.patch(`/users/${userId}`, payload);
  return data;
}

export async function softDeleteUsers(userId: string) {
  const { data } = await AuthClient.delete(`/users/${userId}`);
  return data;
}

export async function hardDeleteUsers(userId: string) {
  const { data } = await AuthClient.delete(`/users/${userId}/hard`);
  return data;
}
