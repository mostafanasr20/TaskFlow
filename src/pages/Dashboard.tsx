import {
  ClipboardList,
  CircleCheck,
  Clock,
  CalendarDays,
  List,
  ArrowRight,
  Ellipsis,
  Circle,
  ClipboardCheck ,
} from "lucide-react";
import "./dashboard.css";
import type { Task } from "../types/task";
const stats = [
  { label: "Total Tasks", value: 12, icon: ClipboardList, color: "blue" },
  { label: "Completed", value: 5, icon: CircleCheck, color: "green" },
  { label: "In Progress", value: 4, icon: Clock, color: "orange" },
  { label: "Pending", value: 3, icon: CalendarDays, color: "purple" },
];

const recentTasks: Task[] = [
  {
    id: 1,
    title: "Finish the TaskFlow UI design",
    date: "Dec 5, 2026",
    status: "Pending",
  },
  {
    id: 2,
    title: "Update React dependencies",
    date: " Dec 3, 2026",
    status: "Completed",
  },
  {
    id: 3,
    title: "Fix sidebar responsive issue",
    date: "Dec 4, 2026",
    status: "In Progress",
  },
  {
    id: 4,
    title: "Add task filtering feature",
    date: "Dec 6, 2026",
    status: "Pending",
  },
];

export default function Dashboard() {
  return (
    <section className="dashboard">
      <h1>
        {" "}
        Welcome back, <span className="highlight">Mustafa! 👋</span>
      </h1>
      <p> Let's get things done today! </p>
      <div className="stats">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className={`stat-card ${item.color}`}>
              <div className="stat-icon">
                <Icon size={28} />
              </div>
              <div className="stat-info">
                <h3>{item.value}</h3>
                <p>{item.label}</p>
              </div>
            </div>
          );
        })}
      </div>
      <div className="dashboard-grid">
      <div className="recent-tasks">
        <div className="recent-header">
          <div className="recent-title">
          <List />
          <h2>Recent Tasks</h2>
          </div>
          <a href="#" className="view-all">View All  <ArrowRight /></a>
         
        </div>
        <ul className="task-list">
          {recentTasks.map((task) => (
            <li key={task.id} className="task-row">
              {task.status === "Completed" ? (
                <CircleCheck size={22} />
              ) : (
                <Circle size={22} />
              )}
              <div className="task-info">
                <h4>{task.title}</h4>
                <span>
                  <CalendarDays size={14} />
                  {task.date}
                </span>
              </div>
              <span
                className={`badge ${task.status.toLowerCase().replace(" ", "-")}`}
              >
                {task.status}
              </span>
              <button>
                <Ellipsis size={18} />
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="motivation">
        <ClipboardCheck size={64} />
        <h3>Small steps make <span className="highlight">big</span> changes!</h3>
      </div>
      </div>
    </section>
  );
}
