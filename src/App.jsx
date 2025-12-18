import { useEffect, useState } from "react";

const API = "http://127.0.0.1:5000";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null);

  const loadTasks = async () => {
    const res = await fetch(`${API}/tasks`);
    const data = await res.json();
    setTasks(data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const submitTask = async () => {
    if (!title.trim()) return;

    if (editId) {
      await fetch(`${API}/tasks/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });
      setEditId(null);
    } else {
      await fetch(`${API}/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });
    }

    setTitle("");
    loadTasks();
  };

  const deleteTask = async (id) => {
    await fetch(`${API}/tasks/${id}`, { method: "DELETE" });
    loadTasks();
  };

  const editTask = (task) => {
    setTitle(task.title);
    setEditId(task.id);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>📝 Task Manager</h1>
        <p style={styles.subtitle}>
          Add, edit and manage your tasks easily
        </p>

        {/* INPUT */}
        <div style={styles.inputRow}>
          <input
            style={styles.input}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter new task..."
          />
          <button style={styles.addBtn} onClick={submitTask}>
            {editId ? "Update" : "Add"}
          </button>
        </div>

        {/* TASK LIST */}
        <div style={styles.list}>
          {tasks.length === 0 && (
            <p style={styles.empty}>No tasks yet ✨</p>
          )}

          {tasks.map((task) => (
            <div key={task.id} style={styles.task}>
              <span>{task.title}</span>
              <div>
                <button
                  style={styles.editBtn}
                  onClick={() => editTask(task)}
                >
                  ✏️
                </button>
                <button
                  style={styles.deleteBtn}
                  onClick={() => deleteTask(task.id)}
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    width: "100vw",
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    background: "rgba(255, 255, 255, 0.95)",
    borderRadius: "18px",
    padding: "28px",
    width: "100%",
    maxWidth: "420px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
  },
  title: {
    margin: 0,
    fontSize: "28px",
    color: "#4f46e5",
    textAlign: "center",
  },
  subtitle: {
    textAlign: "center",
    color: "#555",
    marginBottom: "20px",
  },
  inputRow: {
    display: "flex",
    gap: "10px",
    marginBottom: "18px",
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  addBtn: {
    padding: "10px 16px",
    background: "#4f46e5",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  task: {
    background: "#f3f4f6",
    padding: "10px 12px",
    borderRadius: "8px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  editBtn: {
    marginRight: "6px",
    
    border: "none",
    padding: "6px 8px",
    borderRadius: "6px",
    cursor: "pointer",
    color: "white",
  },
  deleteBtn: {
    
    border: "none",
    padding: "6px 8px",
    borderRadius: "6px",
    cursor: "pointer",
    color: "white",
  },
  empty: {
    textAlign: "center",
    color: "#777",
    fontStyle: "italic",
  },
};
