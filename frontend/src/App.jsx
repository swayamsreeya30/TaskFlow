
import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState("All");

  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "Medium",
    dueDate: ""
  });

  // Fetch tasks from backend
  const fetchTasks = async () => {
    try {
      setError("");

      const response = await fetch(API_URL);
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to load tasks");
      }

      setTasks(result.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Handle form input
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Add or update a task
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      alert("Please enter a task title");
      return;
    }

    try {
      setSaving(true);
      setError("");

      const payload = {
        title: form.title.trim(),
        description: form.description,
        priority: form.priority
      };

      if (form.dueDate) {
        payload.dueDate = form.dueDate;
      }

      const url = editingId
        ? `${API_URL}/${editingId}`
        : API_URL;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to save task");
      }

      setForm({
        title: "",
        description: "",
        priority: "Medium",
        dueDate: ""
      });

      setEditingId(null);
      await fetchTasks();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // Edit task
  const handleEdit = (task) => {
    setEditingId(task._id);

    setForm({
      title: task.title || "",
      description: task.description || "",
      priority: task.priority || "Medium",
      dueDate: task.dueDate
        ? new Date(task.dueDate).toISOString().split("T")[0]
        : ""
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Change task status
  const handleStatus = async (id, status) => {
    try {
      const response = await fetch(`${API_URL}/${id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ status })
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to update status");
      }

      await fetchTasks();
    } catch (err) {
      setError(err.message);
    }
  };

  // Delete task
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to delete task");
      }

      await fetchTasks();
    } catch (err) {
      setError(err.message);
    }
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "All") return true;
    return task.status === filter;
  });

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pending = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const cancelEdit = () => {
    setEditingId(null);
    setForm({
      title: "",
      description: "",
      priority: "Medium",
      dueDate: ""
    });
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="logo">TaskFlow.</h2>
        <p className="side-label">WORKSPACE</p>

        <div className="side-link active">
          <span>▦</span> Dashboard
        </div>

        <div className="side-link">
          <span>✓</span> My Tasks
        </div>

        <div className="sidebar-bottom">
          <p>Stay organized.</p>
          <small>One task at a time.</small>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <p className="welcome">YOUR WORKSPACE</p>
            <h1>Task Dashboard</h1>
            <p className="subtitle">
              Manage your work and stay productive.
            </p>
          </div>

          <div className="profile">S</div>
        </header>

        <section className="stats">
          <div className="stat-card">
            <span>Total Tasks</span>
            <h2>{tasks.length}</h2>
            <small>All your tasks</small>
          </div>

          <div className="stat-card">
            <span>Pending</span>
            <h2>{pending}</h2>
            <small>Waiting to be completed</small>
          </div>

          <div className="stat-card">
            <span>Completed</span>
            <h2>{completed}</h2>
            <small>Successfully finished</small>
          </div>
        </section>

        <section className="content-grid">
          <div className="panel form-panel">
            <h2>{editingId ? "Edit Task" : "Create a Task"}</h2>
            <p className="panel-description">
              Add details about your work.
            </p>

            <form onSubmit={handleSubmit}>
              <label>Task Title *</label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Enter task title"
                required
              />

              <label>Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Add task details"
                rows="3"
              />

              <label>Priority</label>
              <select
                name="priority"
                value={form.priority}
                onChange={handleChange}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>

              <label>Due Date</label>
              <input
                type="date"
                name="dueDate"
                value={form.dueDate}
                onChange={handleChange}
              />

              <button className="primary-btn" disabled={saving}>
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Task"
                    : "+ Add Task"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={cancelEdit}
                >
                  Cancel
                </button>
              )}
            </form>
          </div>

          <div className="panel tasks-panel">
            <div className="tasks-heading">
              <div>
                <h2>My Tasks</h2>
                <p className="panel-description">
                  Your saved tasks appear here.
                </p>
              </div>

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="filter-select"
              >
                <option value="All">All</option>
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            {error && (
              <div className="error-message">{error}</div>
            )}

            {loading ? (
              <p className="empty-message">Loading tasks...</p>
            ) : filteredTasks.length === 0 ? (
              <p className="empty-message">
                No tasks found. Add your first task!
              </p>
            ) : (
              <div className="task-list">
                {filteredTasks.map((task) => (
                  <div className="task-item" key={task._id}>
                    <div className="task-top">
                      <h3>{task.title}</h3>

                      <span className={`priority ${task.priority?.toLowerCase()}`}>
                        {task.priority}
                      </span>
                    </div>

                    <p className="task-description">
                      {task.description || "No description provided"}
                    </p>

                    {task.dueDate && (
                      <small className="due-date">
                        Due: {new Date(task.dueDate).toLocaleDateString()}
                      </small>
                    )}

                    <div className="task-actions">
                      <span className={`status ${task.status?.toLowerCase()}`}>
                        {task.status}
                      </span>

                      <div>
                        <button
                          className="action-btn"
                          onClick={() => handleEdit(task)}
                        >
                          Edit
                        </button>

                        <button
                          className="action-btn complete-btn"
                          onClick={() =>
                            handleStatus(
                              task._id,
                              task.status === "Completed"
                                ? "Pending"
                                : "Completed"
                            )
                          }
                        >
                          {task.status === "Completed"
                            ? "Reopen"
                            : "Complete"}
                        </button>

                        <button
                          className="action-btn delete-btn"
                          onClick={() => handleDelete(task._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        <footer>
          TaskFlow © 2026 | Manage your work, one task at a time.
        </footer>
      </main>
    </div>
  );
}

export default App;
