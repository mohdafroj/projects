export interface Employee {
  id: string;
  employeeCode: string;
  fullName: string;
  email: string;
  department: string;
  designation: string;
  status: "Active" | "On leave" | "Inactive";
}
