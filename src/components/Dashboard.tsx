import type { Employee } from "../types/employee";

interface DashboardProps {
  employees: Employee[];
}

export default function Dashboard({ employees }: DashboardProps) {
  const total = employees.length;
  const active = employees.filter((e) => e.status === "Active").length;
  const onLeave = employees.filter((e) => e.status === "On Leave").length;

  return (
    <div>
      <h1>Dashboard</h1>

      <div className="card-container">
        <div className="card">
          <h3>Total Employees</h3>
          <p>{total}</p>
        </div>

        <div className="card">
          <h3>Active</h3>
          <p>{active}</p>
        </div>

        <div className="card">
          <h3>On Leave</h3>
          <p>{onLeave}</p>
        </div>
      </div>
    </div>
  );
}