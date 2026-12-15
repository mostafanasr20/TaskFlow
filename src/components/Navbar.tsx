import { Search, Bell, ChevronDown, User } from "lucide-react";
import "./Navbar.css";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="search">
        <Search size={20} />
        <input type="text" placeholder="Search for tasks..." />
      </div>
      <div className="navbar-actions">
        <button className="notification">
          <Bell size={20} />
          <span className="dot"></span>
        </button>
        <div className="user">
          <User size={20} />
          <ChevronDown size={20} />
        </div>
      </div>
    </header>
  );
}
