import type { Task } from "../types/task";
import TaskCard from "../components/TaskCard";

export default function Tasks({ tasks }: { tasks: Task[] }){
    return(
        <>
        <h1>All Tasks</h1>
        <ul className="task-list">

            {tasks.map((task) =>(
                <TaskCard key={task.id} task={task}/>
            ))}
        </ul>
        </>
    )
}