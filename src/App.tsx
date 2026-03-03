import { useState } from "react";
import employeesData from "./data/employees.json";
import type { Employee } from "./types/employee";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import EmployeeDirectory from "./components/EmployeeDirectory";
import './App.css'

type ModuleKey = "directory" | "dashboard";

const EMPLOYEES: Employee[] = employeesData as Employee[];

function App() {
  const [activeModule, setActiveModule] = useState<ModuleKey>("directory");

  return (
    <>
      <div className="app">
        <Sidebar
          activeModule={activeModule}
          setActiveModule={setActiveModule}
        />

        <main className="main-content">
          {activeModule === "directory" ? (
            <EmployeeDirectory employees={EMPLOYEES} />
          ) : (
            <Dashboard employees={EMPLOYEES} />
          )}
        </main>
      </div>
    </>
  )
}

export default App
