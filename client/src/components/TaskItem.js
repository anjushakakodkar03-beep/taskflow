function TaskItem({ task, onEdit, onDelete, onStatusChange }) {
  return (
    <article className="task-item">
      <div className="task-item-head">
        <div>
          <div className="task-meta">
            <span className={`badge status-${task.status.toLowerCase().replace(/\s/g, "-")}`}>
              {task.status}
            </span>
            <span className={`badge priority-${task.priority.toLowerCase()}`}>
              {task.priority}
            </span>
          </div>
          <h3>{task.title}</h3>
        </div>
        <select
          className="status-select"
          value={task.status}
          onChange={(event) => onStatusChange(task, event.target.value)}
        >
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
      </div>
      <p>{task.description || "No description added for this task yet."}</p>
      <div className="task-footer">
        <span>
          Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "No deadline"}
        </span>
        <div className="task-actions">
          <button type="button" className="ghost-button" onClick={() => onEdit(task)}>
            Edit
          </button>
          <button type="button" className="danger-button" onClick={() => onDelete(task._id)}>
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}

export default TaskItem;
