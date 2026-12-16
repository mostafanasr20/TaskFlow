import {
  ClipboardList,
  CircleCheck,
  Clock,
  CalendarDays,
  List,
  ArrowRight,
  ClipboardCheck,
} from "lucide-react";
import "./dashboard.css";
import type { Task } from "../types/task";

import TaskCard from "../components/TaskCard";

export default function Dashboard({ tasks }: { tasks: Task[] }) {
  const completed = tasks.filter((task) => task.status === "Completed").length;

  const inProgress = tasks.filter((task) => task.status === "In Progress").length;

  const pending = tasks.filter((task) => task.status === "Pending").length;

  const stats = [
    { label: "Total Tasks", value: tasks.length, icon: ClipboardList, color: "blue" },
    { label: "Completed", value: completed, icon: CircleCheck, color: "green" },
    { label: "In Progress", value: inProgress, icon: Clock, color: "orange" },
    { label: "Pending", value: pending, icon: CalendarDays, color: "purple" },
  ];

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
            <a href="#" className="view-all">
              View All <ArrowRight />
            </a>
          </div>
          <ul className="task-list">
            {tasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </ul>
        </div>
        <div className="motivation">
          <ClipboardCheck size={64} />
          <h3>
            Small steps make <span className="highlight">big</span> changes!
          </h3>
        </div>
      </div>
    </section>
  );
}
