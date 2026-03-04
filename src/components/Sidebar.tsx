import type { Dispatch, SetStateAction } from "react";
import type { ModuleKey } from "../types/employee";

interface SidebarProps {
  activeModule: ModuleKey;
  setActiveModule: Dispatch<SetStateAction<ModuleKey>>;
}

export default function Sidebar({
  activeModule,
  setActiveModule,
}: SidebarProps) {
  return (
    <aside className="sidebar">
      <h2 className="sidebar-title">Company Portal</h2>

      <button
        className={`nav-button ${
          activeModule === "directory" ? "active" : ""
        }`}
        onClick={() => setActiveModule("directory")}
      >
        Employee Directory
      </button>

      <button
        className={`nav-button ${
          activeModule === "dashboard" ? "active" : ""
        }`}
        onClick={() => setActiveModule("dashboard")}
      >
        Dashboard
      </button>
    </aside>
  );
}