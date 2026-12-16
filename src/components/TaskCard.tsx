import type { Task } from "../types/task";

import { CircleCheck, CalendarDays, Ellipsis, Circle } from "lucide-react";

export default function TaskCard({ task }: { task: Task }) {
  return (
    <li className="task-row">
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
      <span className={`badge ${task.status.toLowerCase().replace(" ", "-")}`}>
        {task.status}
      </span>
      <button>
        <Ellipsis size={18} />
      </button>
    </li>
  );
}
