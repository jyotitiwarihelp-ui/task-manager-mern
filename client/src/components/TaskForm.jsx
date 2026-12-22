import { useEffect, useState } from "react";
import { Plus, Save, X } from "lucide-react";

export default function TaskForm({ onSubmit, editingTask, onCancel }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    setTitle(editingTask?.title || "");
    setDescription(editingTask?.description || "");
  }, [editingTask]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim()) return;
    const saved = await onSubmit({ title: title.trim(), description: description.trim() });
    if (saved) {
      setTitle("");
      setDescription("");
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <div>
          <p className="eyebrow">{editingTask ? "UPDATE YOUR TASK" : "NEW TASK"}</p>
          <h2>{editingTask ? "Edit task" : "What needs to be done?"}</h2>
        </div>
        {editingTask && (
          <button type="button" className="icon-button" onClick={onCancel} aria-label="Cancel editing">
            <X size={18} />
          </button>
        )}
      </div>

      <label htmlFor="task-title">Task title</label>
      <input
        id="task-title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="e.g. Practice JavaScript"
        maxLength={120}
        required
      />

      <label htmlFor="task-description">Description <span>(optional)</span></label>
      <textarea
        id="task-description"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        placeholder="Add a few details..."
        rows={3}
        maxLength={1000}
      />

      <button className="primary-button" type="submit">
        {editingTask ? <Save size={17} /> : <Plus size={17} />}
        {editingTask ? "Save changes" : "Add task"}
      </button>
    </form>
  );
}
