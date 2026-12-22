import { ListTodo } from "lucide-react";
import TaskItem from "./TaskItem.jsx";

export default function TaskList({ tasks, filter, onToggle, onEdit, onDelete }) {
  const visibleTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  if (visibleTasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon"><ListTodo size={27} /></div>
        <h3>No tasks here yet</h3>
        <p>Add a task or choose another filter.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {visibleTasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
