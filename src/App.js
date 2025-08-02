import React, { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  // Add new task
  const addTask = () => {
    if (input.trim() === "") return;
    setTasks([
      ...tasks,
      { id: Date.now(), text: input.trim(), completed: false }
    ]);
    setInput("");
  };

  // Remove a task by id
  const removeTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Toggle completed status
  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Separate tasks by status
  const pendingTasks = tasks.filter((t) => !t.completed);
  const completedTasks = tasks.filter((t) => t.completed);

  return (
    <div style={styles.app}>
      <h1 style={{ color: "white" }}>Task Tracker</h1>

      <div style={styles.inputArea}>
        <input
          type="text"
          placeholder="Enter new task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={styles.input}
          onKeyDown={(e) => {
            if (e.key === "Enter") addTask();
          }}
        />
        <button onClick={addTask} style={styles.addButton}>
          Add Task
        </button>
      </div>

      <div style={styles.taskSection}>
        <h2 style={{ color: "white" }}>Pending Tasks</h2>
        {pendingTasks.length === 0 && (
          <p style={{ color: "#ccc" }}>No pending tasks!</p>
        )}
        <ul style={styles.taskList}>
          {pendingTasks.map((task) => (
            <li key={task.id} style={styles.taskItem}>
              <span>{task.text}</span>
              <div>
                <button
                  onClick={() => toggleTask(task.id)}
                  style={styles.completeButton}
                >
                  ✔
                </button>
                <button
                  onClick={() => removeTask(task.id)}
                  style={styles.removeButton}
                >
                  ✖
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div style={styles.taskSection}>
        <h2 style={{ color: "white" }}>Completed Tasks</h2>
        {completedTasks.length === 0 && (
          <p style={{ color: "#ccc" }}>No completed tasks!</p>
        )}
        <ul style={styles.taskList}>
          {completedTasks.map((task) => (
            <li
              key={task.id}
              style={{ ...styles.taskItem, textDecoration: "line-through", opacity: 0.6 }}
            >
              <span>{task.text}</span>
              <div>
                <button
                  onClick={() => toggleTask(task.id)}
                  style={styles.pendingButton}
                >
                  ↺
                </button>
                <button
                  onClick={() => removeTask(task.id)}
                  style={styles.removeButton}
                >
                  ✖
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const styles = {
  app: {
    minHeight: "100vh",
    padding: 20,
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  inputArea: {
    display: "flex",
    marginBottom: 20,
    gap: 10,
  },
  input: {
    flex: 1,
    padding: "10px 15px",
    fontSize: 16,
    borderRadius: 5,
    border: "none",
    outline: "none",
  },
  addButton: {
    padding: "10px 20px",
    fontSize: 16,
    borderRadius: 5,
    border: "none",
    backgroundColor: "#34d399", // green
    color: "white",
    cursor: "pointer",
  },
  taskSection: {
    marginBottom: 30,
  },
  taskList: {
    listStyle: "none",
    paddingLeft: 0,
  },
  taskItem: {
    backgroundColor: "rgba(255,255,255,0.1)",
    marginBottom: 10,
    padding: "10px 15px",
    borderRadius: 5,
    color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  completeButton: {
    marginRight: 10,
    backgroundColor: "#34d399",
    border: "none",
    color: "white",
    cursor: "pointer",
    borderRadius: 5,
    fontSize: 18,
    padding: "5px 10px",
  },
  pendingButton: {
    marginRight: 10,
    backgroundColor: "#fbbf24",
    border: "none",
    color: "white",
    cursor: "pointer",
    borderRadius: 5,
    fontSize: 18,
    padding: "5px 10px",
  },
  removeButton: {
    backgroundColor: "#ef4444",
    border: "none",
    color: "white",
    cursor: "pointer",
    borderRadius: 5,
    fontSize: 18,
    padding: "5px 10px",
  },
};

export default App;
