import { AuthClient } from "@/lib/api-clients";
import type { Employee } from "./employee-types";

export async function getEmployees() {
  const { data } = await AuthClient.get<Employee[]>("/employees");
  return data;
}
