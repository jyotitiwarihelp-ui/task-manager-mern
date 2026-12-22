import { useEffect, useMemo, useState } from "react";
import { CheckCheck, ClipboardList, ListTodo, Sparkles } from "lucide-react";
import TaskForm from "./components/TaskForm.jsx";
import TaskList from "./components/TaskList.jsx";
import {
  getTasks,
  createTask,
  updateTask,
  toggleTaskComplete,
  deleteTask
} from "./services/taskService.js";

const filters = [
  { id: "all", label: "All tasks" },
  { id: "active", label: "In progress" },
  { id: "completed", label: "Completed" }
];

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadTasks() {
    try {
      setError("");
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  const counts = useMemo(() => ({
    total: tasks.length,
    completed: tasks.filter((task) => task.completed).length,
    active: tasks.filter((task) => !task.completed).length
  }), [tasks]);

  async function handleSave(taskData) {
    try {
      setError("");
      if (editingTask) {
        const updated = await updateTask(editingTask._id, taskData);
        setTasks((current) => current.map((task) => task._id === updated._id ? updated : task));
        setEditingTask(null);
      } else {
        const created = await createTask(taskData);
        setTasks((current) => [created, ...current]);
      }
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  async function handleToggle(id) {
    try {
      const updated = await toggleTaskComplete(id);
      setTasks((current) => current.map((task) => task._id === id ? updated : task));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await deleteTask(id);
      setTasks((current) => current.filter((task) => task._id !== id));
      if (editingTask?._id === id) setEditingTask(null);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/">
          <span className="brand-mark"><CheckCheck size={20} /></span>
          <span>day<span className="brand-accent">list</span></span>
        </a>
        <span className="topbar-note"><Sparkles size={15} /> Make today count</span>
      </header>

      <section className="hero">
        <p className="eyebrow">YOUR PERSONAL WORKSPACE</p>
        <h1>A little progress,<br /><span>every single day.</span></h1>
        <p className="hero-description">Keep your tasks clear, stay focused, and get things done.</p>
      </section>

      <section className="stats-grid" aria-label="Task statistics">
        <div className="stat-card">
          <span className="stat-icon purple"><ClipboardList size={19} /></span>
          <span className="stat-label">Total tasks</span>
          <strong>{counts.total}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-icon blue"><ListTodo size={19} /></span>
          <span className="stat-label">In progress</span>
          <strong>{counts.active}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-icon green"><CheckCheck size={19} /></span>
          <span className="stat-label">Completed</span>
          <strong>{counts.completed}</strong>
        </div>
      </section>

      <section className="workspace">
        <TaskForm
          onSubmit={handleSave}
          editingTask={editingTask}
          onCancel={() => setEditingTask(null)}
        />

        <section className="tasks-panel">
          <div className="tasks-heading">
            <div>
              <p className="eyebrow">YOUR LIST</p>
              <h2>Tasks</h2>
            </div>
            <span className="task-count">{counts.total} total</span>
          </div>

          <nav className="filter-tabs" aria-label="Filter tasks">
            {filters.map((item) => (
              <button
                key={item.id}
                className={filter === item.id ? "filter-tab active" : "filter-tab"}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
                {item.id === "all" && <span>{counts.total}</span>}
              </button>
            ))}
          </nav>

          {error && <div className="error-message" role="alert">{error}</div>}
          {loading ? (
            <div className="loading-state">Loading your tasks...</div>
          ) : (
            <TaskList
              tasks={tasks}
              filter={filter}
              onToggle={handleToggle}
              onEdit={setEditingTask}
              onDelete={handleDelete}
            />
          )}
        </section>
      </section>

      <footer className="footer">Built with React, Node.js, Express & MongoDB</footer>
    </main>
  );
}
