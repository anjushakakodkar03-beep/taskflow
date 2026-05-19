import { useEffect, useState } from "react";

const initialState = {
  title: "",
  description: "",
  dueDate: "",
  priority: "Medium",
  status: "Pending"
};

function TaskForm({ onSubmit, activeTask, onCancel, submitting }) {
  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    if (activeTask) {
      setFormData({
        title: activeTask.title || "",
        description: activeTask.description || "",
        dueDate: activeTask.dueDate ? activeTask.dueDate.slice(0, 10) : "",
        priority: activeTask.priority || "Medium",
        status: activeTask.status || "Pending"
      });
    } else {
      setFormData(initialState);
    }
  }, [activeTask]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onSubmit(formData);
    if (!activeTask) {
      setFormData(initialState);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          Title
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Finish API integration"
            required
          />
        </label>
        <label>
          Due Date
          <input
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
          />
        </label>
        <label className="full-span">
          Description
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            placeholder="Add more context for the task"
          />
        </label>
        <label>
          Priority
          <select name="priority" value={formData.priority} onChange={handleChange}>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </label>
        <label>
          Status
          <select name="status" value={formData.status} onChange={handleChange}>
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </label>
      </div>
      <div className="form-actions">
        {activeTask ? (
          <button type="button" className="ghost-button" onClick={onCancel}>
            Cancel
          </button>
        ) : null}
        <button type="submit" className="primary-button" disabled={submitting}>
          {submitting ? "Saving..." : activeTask ? "Update Task" : "Create Task"}
        </button>
      </div>
    </form>
  );
}

export default TaskForm;
