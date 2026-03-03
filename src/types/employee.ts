export type Status = "Active" | "On Leave" | "Remote";
export type Department = "Engineering" | "Marketing" | "Sales" | "HR";

export interface Employee {
  id: number;
  name: string;
  department: Department;
  position: string;
  email: string;
  status: Status;
}