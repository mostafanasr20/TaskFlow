import { ClipboardList, CircleCheck, Clock, CalendarDays } from "lucide-react";
import "./dashboard.css";
const stats = [
  { label: "Total Tasks", value: 12, icon: ClipboardList , color: "blue"},
  { label: "Completed", value: 5, icon: CircleCheck, color: "green"  },
  { label: "In Progress", value: 4, icon: Clock,color: "orange" },
  { label: "Pending", value: 3, icon: CalendarDays, color: "purple"}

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
        {stats.map((item) =>{
            const Icon = item.icon
            return(
                <div key={item.label} className={`stat-card ${item.color}`}>
                    <div className="stat-icon">
                       <Icon size={28} />
                    </div>
                    <div className="stat-info">
                        <h3>{item.value}</h3>
                        <p>{item.label}</p>
                    </div>
                </div>
            )
        })}
      </div>
    </section>
  );
}
