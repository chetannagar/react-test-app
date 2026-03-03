import { useMemo, useState } from "react";
import type { Employee, Department, Status } from "../types/employee";

interface Props {
  employees: Employee[];
}

export default function EmployeeDirectory({ employees }: Props) {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState<"All" | Department>("All");
  const [status, setStatus] = useState<"All" | Status>("All");

  const filteredEmployees = useMemo(() => {
    const searchTerm = search.toLowerCase();

    return employees.filter((employee) => {
      const matchesSearch = employee.name
        .toLowerCase()
        .includes(searchTerm);

      const matchesDepartment =
        department === "All" || employee.department === department;

      const matchesStatus =
        status === "All" || employee.status === status;

      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }, [employees, search, department, status]);

  return (
    <div>
      <h1>Employee Directory</h1>

      <div className="controls">
        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={department}
          onChange={(e) =>
            setDepartment(e.target.value as "All" | Department)
          }
        >
          <option value="All">All Departments</option>
          <option value="Engineering">Engineering</option>
          <option value="Marketing">Marketing</option>
          <option value="Sales">Sales</option>
          <option value="HR">HR</option>
        </select>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as "All" | Status)}
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="On Leave">On Leave</option>
          <option value="Remote">Remote</option>
        </select>

        <div className="result-count">
          Showing {filteredEmployees.length} of {employees.length} employees
        </div>
      </div>

      <table className="employee-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Position</th>
            <th>Email</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {filteredEmployees.length === 0 ? (
            <tr>
              <td colSpan={5} className="no-results">
                No results found
              </td>
            </tr>
          ) : (
            filteredEmployees.map((employee) => (
              <tr key={employee.id}>
                <td>{employee.name}</td>
                <td>{employee.department}</td>
                <td>{employee.position}</td>
                <td>{employee.email}</td>
                <td>
                  <span className={`status ${employee.status.replace(" ", "-")}`}>
                    {employee.status}
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}