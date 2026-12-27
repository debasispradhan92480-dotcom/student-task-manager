
import { useEffect, useState } from "react";
import "./App.css";
import Calendar from "./Calendar";
import Auth from "./Auth";

function App() {
  // User Login State
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("studyTrackUser");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Task State
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("studentTasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [taskName, setTaskName] = useState("");
  const [subject, setSubject] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [editingId, setEditingId] = useState(null);

  // Dark Mode
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  // Save Tasks
  useEffect(() => {
    localStorage.setItem("studentTasks", JSON.stringify(tasks));
  }, [tasks]);

  // Save Dark Mode
  useEffect(() => {
    localStorage.setItem("darkMode", String(darkMode));
  }, [darkMode]);

  // Clear Form
  function clearForm() {
    setTaskName("");
    setSubject("");
    setPriority("Medium");
    setDueDate("");
    setEditingId(null);
  }

  // Login Function
  function handleLogin(loggedUser) {
    setUser(loggedUser);

    localStorage.setItem(
      "studyTrackUser",
      JSON.stringify(loggedUser)
    );
  }

  // Logout Function
  function handleLogout() {
    if (window.confirm("Are you sure you want to logout?")) {
      setUser(null);
      localStorage.removeItem("studyTrackUser");
      clearForm();
      setSearch("");
      setFilter("All");
    }
  }

  // Add or Update Task
  function addTask(e) {
    e.preventDefault();

    if (!taskName.trim() || !subject.trim()) {
      alert("Please enter task name and subject!");
      return;
    }

    if (editingId !== null) {
      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task.id === editingId
            ? {
                ...task,
                name: taskName.trim(),
                subject: subject.trim(),
                priority,
                dueDate,
              }
            : task
        )
      );
    } else {
      const newTask = {
        id: crypto.randomUUID(),
        name: taskName.trim(),
        subject: subject.trim(),
        priority,
        dueDate,
        completed: false,
      };

      setTasks((previousTasks) => [
        ...previousTasks,
        newTask,
      ]);
    }

    clearForm();
  }

  // Edit Task
  function editTask(task) {
    setTaskName(task.name);
    setSubject(task.subject);
    setPriority(task.priority);
    setDueDate(task.dueDate);
    setEditingId(task.id);

    document.getElementById("task-form")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  // Complete or Undo Task
  function toggleTask(id) {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed,
            }
          : task
      )
    );
  }

  // Delete Task
  function deleteTask(id) {
    if (window.confirm("Are you sure you want to delete this task?")) {
      setTasks((previousTasks) =>
        previousTasks.filter((task) => task.id !== id)
      );

      if (editingId === id) {
        clearForm();
      }
    }
  }

  // Sidebar Navigation
  function scrollToSection(id) {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  }

  // Dashboard Statistics
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  const progress = totalTasks
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0;

  // Search and Filter
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.name.toLowerCase().includes(search.toLowerCase()) ||
      task.subject.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      (filter === "Pending" && !task.completed) ||
      (filter === "Completed" && task.completed);

    return matchesSearch && matchesFilter;
  });

  // Show Login Page
  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  // Dashboard
  return (
    <div className={`app ${darkMode ? "dark-mode" : ""}`}>

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="logo">
          📚 StudyTrack
        </div>

        <p className="menu-title">MENU</p>

        <div
          className="menu-item active"
          onClick={() => scrollToSection("dashboard")}
        >
          🏠 Dashboard
        </div>

        <div
          className="menu-item"
          onClick={() => scrollToSection("my-tasks")}
        >
          📝 My Tasks
        </div>

        <div
          className="menu-item"
          onClick={() => scrollToSection("progress")}
        >
          📊 Progress
        </div>

        <div
          className="menu-item calendar-menu"
          onClick={() => scrollToSection("calendar")}
        >
          📅 Calendar
        </div>

        {/* Dark Mode Button */}
        <button
          className="theme-toggle"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>

        {/* Logout Button */}
        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          🚪 Logout
        </button>

        {/* Student Profile */}
        <div className="sidebar-bottom">

          <div className="profile-icon">
            {user.name.charAt(0).toUpperCase()}
          </div>

          <div>
            <strong>{user.name}</strong>
            <p>Welcome back!</p>
          </div>

        </div>

      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Header */}
        <header className="topbar" id="dashboard">

          <div>
            <h1>Dashboard</h1>
            <p>Manage your studies and stay productive.</p>
          </div>

          <div className="today">
            📅 {new Date().toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </div>

        </header>

        {/* Welcome Section */}
        <section className="welcome">

          <div>
            <h2>Hello, {user.name}! 👋</h2>
            <p>
              Keep learning, keep growing. You've got this!
            </p>
          </div>

          <div className="welcome-icon">
            🎯
          </div>

        </section>

        {/* Statistics Cards */}
        <section className="stats">

          <div className="stat-card">
            <div className="stat-icon purple">📋</div>
            <p>Total Tasks</p>
            <h2>{totalTasks}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">✅</div>
            <p>Completed</p>
            <h2>{completedTasks}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">⏳</div>
            <p>Pending</p>
            <h2>{pendingTasks}</h2>
          </div>

        </section>

        {/* Progress Section */}
        <section className="progress-section" id="progress">

          <div className="section-heading">
            <h2>Your Progress</h2>
            <strong>{progress}%</strong>
          </div>

          <div className="progress-bar">

            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            ></div>

          </div>

          <p>
            {completedTasks} out of {totalTasks} tasks completed
          </p>

        </section>

        {/* Add or Edit Task */}
        <section
          className="task-form-section"
          id="task-form"
        >

          <h2>
            {editingId !== null
              ? "✏️ Edit Task"
              : "➕ Add New Task"}
          </h2>

          <form onSubmit={addTask} className="task-form">

            <input
              type="text"
              placeholder="Enter task name"
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Enter subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
            />

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="Low">Low Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="High">High Priority</option>
            </select>

            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />

            <button type="submit">
              {editingId !== null
                ? "Update Task"
                : "+ Add Task"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                className="cancel-btn"
                onClick={clearForm}
              >
                Cancel
              </button>
            )}

          </form>

        </section>

        {/* My Tasks Section */}
        <section className="tasks-section" id="my-tasks">

          <div className="section-heading">
            <h2>My Tasks</h2>
            <span>{filteredTasks.length} tasks</span>
          </div>

          {/* Search and Filter */}
          <div className="task-controls">

            <input
              type="text"
              placeholder="🔍 Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Tasks</option>
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
            </select>

          </div>

          {/* Task List */}
          <div className="task-list">

            {filteredTasks.length === 0 ? (

              <div className="empty-state">
                <div>📭</div>
                <h3>No tasks found</h3>
                <p>Add a new task to get started!</p>
              </div>

            ) : (

              filteredTasks.map((task) => (

                <div className="task-card" key={task.id}>

                  <div className="task-info">

                    <h3 className={task.completed ? "done" : ""}>
                      {task.name}
                    </h3>

                    <p>{task.subject}</p>

                    <small>
                      📅 {task.dueDate || "No deadline"}
                    </small>

                  </div>

                  <div className="task-actions">

                    <span
                      className={`priority ${task.priority.toLowerCase()}`}
                    >
                      {task.priority}
                    </span>

                    <button
                      className="edit-btn"
                      onClick={() => editTask(task)}
                    >
                      ✏️ Edit
                    </button>

                    <button
                      className="complete-btn"
                      onClick={() => toggleTask(task.id)}
                    >
                      {task.completed ? "Undo" : "Complete"}
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteTask(task.id)}
                    >
                      Delete
                    </button>

                  </div>

                </div>

              ))

            )}

          </div>

        </section>

        {/* Calendar Section */}
        <Calendar tasks={tasks} />

        {/* Footer */}
        <footer>
          © 2026 StudyTrack | Built with React.js
        </footer>

      </main>

    </div>
  );
}

export default App;
