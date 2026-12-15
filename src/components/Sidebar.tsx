import {
  LayoutDashboard,
  ListChecks,
  Play,
  CircleCheck,
  Settings,
  Sprout,
  CheckSquare,
} from "lucide-react";

import { NavLink } from "react-router-dom";

import "./Sidebar.css";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/" },
  { label: "All Tasks", icon: ListChecks, path: "/tasks" },
  { label: "In Progress", icon: Play, path: "/in-progress" },
  { label: "Completed", icon: CircleCheck, path: "/completed" },
  { label: "Settings", icon: Settings, path: "/settings" },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">
        <div className="logo-icon">
          <CheckSquare size={24} />
        </div>
        <h1>
          Task<span>Flow</span>
        </h1>
      </div>

      <nav className="nav">
        <ul>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  <Icon size={22} />
                  <span>{item.label}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="productivity">
        <Sprout size={28} />
        <h3>Stay Productive!</h3>
        <p>You're doing great!</p>
      </div>
    </aside>
  );
}
