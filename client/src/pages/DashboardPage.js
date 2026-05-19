import { useEffect, useState } from "react";
import api from "../api";
import Layout from "../components/Layout";
import TaskFilter from "../components/TaskFilter";
import TaskForm from "../components/TaskForm";
import TaskItem from "../components/TaskItem";
import { useAuth } from "../context/AuthContext";

function DashboardPage() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");
  const [activeTask, setActiveTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const loadTasks = async () => {
    try {
      setLoading(true);
      const params = filter === "All" ? {} : { status: filter };
      const { data } = await api.get("/tasks", { params });
      setTasks(data.tasks);
      setError("");
    } catch (requestError) {
      setError("Unable to load tasks right now.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, [filter]);

  const handleSubmit = async (formData) => {
    try {
      setSaving(true);
      if (activeTask) {
        await api.put(`/tasks/${activeTask._id}`, formData);
      } else {
        await api.post("/tasks", formData);
      }
      setActiveTask(null);
      await loadTasks();
    } catch (submitError) {
      setError(submitError.response?.data?.message || "Unable to save task.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (taskId) => {
    try {
      await api.delete(`/tasks/${taskId}`);
      if (activeTask?._id === taskId) {
        setActiveTask(null);
      }
      await loadTasks();
    } catch (deleteError) {
      setError(deleteError.response?.data?.message || "Unable to delete task.");
    }
  };

  const handleStatusChange = async (task, status) => {
    try {
      await api.put(`/tasks/${task._id}`, { ...task, status });
      await loadTasks();
    } catch (updateError) {
      setError(updateError.response?.data?.message || "Unable to update status.");
    }
  };

  const filteredSummary = {
    total: tasks.length,
    completed: tasks.filter((task) => task.status === "Completed").length,
    active: tasks.filter((task) => task.status !== "Completed").length
  };

  return (
    <Layout
      title={`Welcome back, ${user?.name || "User"}`}
      subtitle="Plan your day, manage progress, and keep every deadline visible."
      actions={
        <button type="button" className="ghost-button" onClick={logout}>
          Logout
        </button>
      }
    >
      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-head">
            <h2>{activeTask ? "Edit Task" : "Create Task"}</h2>
            <p>{activeTask ? "Update details and save changes." : "Add a new task to your board."}</p>
          </div>
          <TaskForm
            onSubmit={handleSubmit}
            activeTask={activeTask}
            onCancel={() => setActiveTask(null)}
            submitting={saving}
          />
        </section>

        <section className="panel">
          <div className="stats-row">
            <div className="stat-card">
              <span>Total Tasks</span>
              <strong>{filteredSummary.total}</strong>
            </div>
            <div className="stat-card">
              <span>In Motion</span>
              <strong>{filteredSummary.active}</strong>
            </div>
            <div className="stat-card">
              <span>Completed</span>
              <strong>{filteredSummary.completed}</strong>
            </div>
          </div>
          <div className="panel-head inline-panel-head">
            <div>
              <h2>Task Board</h2>
              <p>Filter by status and keep priorities moving.</p>
            </div>
            <TaskFilter value={filter} onChange={setFilter} />
          </div>
          {error ? <p className="form-error">{error}</p> : null}
          <div className="task-list">
            {loading ? <p>Loading tasks...</p> : null}
            {!loading && tasks.length === 0 ? (
              <p className="empty-state">No tasks found for the selected filter.</p>
            ) : null}
            {!loading
              ? tasks.map((task) => (
                  <TaskItem
                    key={task._id}
                    task={task}
                    onEdit={setActiveTask}
                    onDelete={handleDelete}
                    onStatusChange={handleStatusChange}
                  />
                ))
              : null}
          </div>
        </section>
      </div>
    </Layout>
  );
}

export default DashboardPage;
