import React, { useState, useEffect } from "react";

const Home = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState("");
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");


  useEffect(() => {
    fetch("https://playground.4geeks.com/todo/users")
      .then((res) => res.json())
      .then((data) => setUsers(data.users))
      .catch((err) => console.error(err));
  }, []);


  useEffect(() => {
    if (!selectedUser) return;

    fetch(`https://playground.4geeks.com/todo/users/${selectedUser}`)
      .then((res) => res.json())
      .then((data) => setTasks(data.todos || []))
      .catch((err) => console.error(err));
  }, [selectedUser]);


  const handleAddTask = async () => {
    if (!newTask.trim() || !selectedUser) return;

    try {
      await fetch(`https://playground.4geeks.com/todo/todos/${selectedUser}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ label: newTask.trim() }),
      });

      setNewTask("");


      const resp = await fetch(
        `https://playground.4geeks.com/todo/users/${selectedUser}`
      );
      const data = await resp.json();
      setTasks(data.todos || []);
    } catch (err) {
      console.error(err);
    }
  };

  // ------------------------
  // 4️⃣ Delete a task
  // ------------------------
  const handleDeleteTask = async (taskId) => {
    try {
      await fetch(`https://playground.4geeks.com/todo/todos/${taskId}`, {
        method: "DELETE",
      });

      // Reload tasks
      const resp = await fetch(
        `https://playground.4geeks.com/todo/users/${selectedUser}`
      );
      const data = await resp.json();
      setTasks(data.todos || []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleClearAll = async () => {
    if (!selectedUser) return;

    try {
      await fetch(`https://playground.4geeks.com/todo/users/${selectedUser}`, {
        method: "DELETE",
      });

      setTasks([]);
      

      await fetch(`https://playground.4geeks.com/todo/users/${selectedUser}`, {
        method: "POST",
      });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container col-4 mt-5">
      <h1>TODO App{selectedUser}</h1>

      {/* Select user */}
      <select
        className="form-select mb-3"
        value={selectedUser}
        onChange={(e) => setSelectedUser(e.target.value)}
      >
        <option value="">Select a user</option>
        {users.map((user) => (
          <option key={user.id} value={user.name}>
            {user.name}
          </option>
        ))}
      </select>

      {/* Add task */}
      <div className="input-group mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Add a task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAddTask()}
          disabled={!selectedUser}
        />
        <button className="btn btn-primary" onClick={handleAddTask} disabled={!selectedUser}>
          Add
        </button>
      </div>

      {/* Task list */}
      <ul className="list-group">
        {tasks.map((task) => (
          <li key={task.id} className="list-group-item d-flex justify-content-between">
            <span>{task.label}</span>
            <button
              className="btn btn-danger btn-sm"
              onClick={() => handleDeleteTask(task.id)}
            >
              X
            </button>
          </li>
        ))}
      </ul>

      {/* Clear all tasks */}
      <button className="btn btn-warning mt-3 w-100" onClick={handleClearAll} disabled={!selectedUser}>
        Clear All Tasks
      </button>
    </div>
  );
};

export default Home;
