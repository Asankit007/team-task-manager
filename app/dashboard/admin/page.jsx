"use client";

import { useEffect, useState } from "react";
import { signOut } from "next-auth/react";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const [tasks, setTasks] = useState([]);
const [filter, setFilter] = useState("all");

  // 🔥 TEAM STATES
  const [showTeamForm, setShowTeamForm] = useState(false);
  const [teamName, setTeamName] = useState("");
  const [selectedMembers, setSelectedMembers] = useState([]);

  const [form, setForm] = useState({
    title: "",
    description: "",
    deadline: "",
    priority: "low",
  });

  // 🔥 Fetch users
  useEffect(() => {
    fetch("/api/users")
      .then((res) => res.json())
      .then(setUsers);
  }, []);

  useEffect(() => {
  fetch("/api/tasks")
    .then((res) => res.json())
    .then(setTasks);
}, []);


const getStatus = (task) => {
  if (task.status === "done") return "done";

  if (task.deadline && new Date(task.deadline) < new Date()) {
    return "overdue";
  }

  return task.status;
};

const stats = {
  total: tasks.length,
  completed: tasks.filter((t) => t.status === "done").length,
  inProgress: tasks.filter((t) => t.status === "in-progress").length,
  overdue: tasks.filter((t) => getStatus(t) === "overdue").length,
};

const filteredTasks = tasks.filter((task) => {
  if (filter === "all") return true;
  return getStatus(task) === filter;
});

  // 🔥 Assign task
  const handleAssign = async () => {
    await fetch("/api/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...form,
        assignedTo: selectedUser,
      }),
    });

    alert("Task Assigned");

    setShowForm(false);
    setForm({
      title: "",
      description: "",
      deadline: "",
      priority: "low",
    });
  };

  // 🔥 Create team
  const handleCreateTeam = async () => {
    await fetch("/api/teams", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: teamName,
        members: selectedMembers,
      }),
    });

    alert("Team Created");

    setShowTeamForm(false);
    setTeamName("");
    setSelectedMembers([]);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10 relative">

      {/* Header */}
      <h1 className="text-3xl font-bold text-black mb-6">
        Admin Dashboard
      </h1>

      {/* 🔥 CREATE TEAM BUTTON */}
      <button
        onClick={() => setShowTeamForm(!showTeamForm)}
        className="mb-6 bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded"
      >
        Create Team
      </button>

      {/* 🔥 TEAM FORM */}
      {showTeamForm && (
        <div className="bg-white p-5 rounded-xl shadow mb-6 max-w-md">
          <h2 className="text-lg font-semibold text-black mb-3">
            Create Team
          </h2>

          <input
            placeholder="Team Name"
            value={teamName}
            onChange={(e) => setTeamName(e.target.value)}
            className="w-full border p-2 mb-3 rounded text-black"
          />

          <div className="mb-3 max-h-40 overflow-y-auto">
            {users.map((user) => (
              <label key={user._id} className="block text-black">
                <input
                  type="checkbox"
                  value={user._id}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedMembers([
                        ...selectedMembers,
                        user._id,
                      ]);
                    } else {
                      setSelectedMembers(
                        selectedMembers.filter(
                          (id) => id !== user._id
                        )
                      );
                    }
                  }}
                />
                {" "}{user.name}
              </label>
            ))}
          </div>

          <button
            onClick={handleCreateTeam}
            className="w-full bg-green-500 text-white py-2 rounded"
          >
            Create Team
          </button>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">

  <div
    onClick={() => setFilter("all")}
    className="bg-white p-4 rounded-xl shadow cursor-pointer hover:bg-gray-100"
  >
    <p className="text-gray-500 text-sm">Total</p>
    <h2 className="text-2xl font-bold text-black">{stats.total}</h2>
  </div>

  <div
    onClick={() => setFilter("done")}
    className="bg-green-100 p-4 rounded-xl shadow cursor-pointer hover:bg-green-200"
  >
    <p className="text-green-700 text-sm">Completed</p>
    <h2 className="text-2xl font-bold text-green-800">{stats.completed}</h2>
  </div>

  <div
    onClick={() => setFilter("in-progress")}
    className="bg-yellow-100 p-4 rounded-xl shadow cursor-pointer hover:bg-yellow-200"
  >
    <p className="text-yellow-700 text-sm">In Progress</p>
    <h2 className="text-2xl font-bold text-yellow-800">{stats.inProgress}</h2>
  </div>

  <div
    onClick={() => setFilter("overdue")}
    className="bg-red-100 p-4 rounded-xl shadow cursor-pointer hover:bg-red-200"
  >
    <p className="text-red-700 text-sm">Overdue</p>
    <h2 className="text-2xl font-bold text-red-800">{stats.overdue}</h2>
  </div>

</div>

      {/* User List */}
      {users.length === 0 && (
        <p className="text-gray-500">No members found</p>
      )}

      {users.map((user) => (
        <div
          key={user._id}
          className="bg-white p-4 mb-3 rounded-xl shadow flex justify-between items-center"
        >
          <p className="text-black font-medium">
            {user.name} ({user.email})
          </p>

          <button
            onClick={() => {
              setSelectedUser(user._id);
              setShowForm(true);
            }}
            className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
          >
            Assign Task
          </button>
        </div>
      ))}

      {/* Assign Task Form */}
      {showForm && (
        <div className="mt-6 bg-white p-5 rounded-xl shadow max-w-md">
          <h2 className="text-lg font-semibold text-black mb-4">
            Assign Task
          </h2>

          <input
            placeholder="Enter title"
            value={form.title}
            onChange={(e) =>
              setForm({ ...form, title: e.target.value })
            }
            className="w-full border p-2 mb-3 rounded text-black"
          />

          <input
            placeholder="Enter description"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
            className="w-full border p-2 mb-3 rounded text-black"
          />

          <input
            type="date"
            value={form.deadline}
            onChange={(e) =>
              setForm({ ...form, deadline: e.target.value })
            }
            className="w-full border p-2 mb-3 rounded text-black"
          />

          <select
            value={form.priority}
            onChange={(e) =>
              setForm({ ...form, priority: e.target.value })
            }
            className="w-full border p-2 mb-4 rounded text-black"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          <button
            onClick={handleAssign}
            className="w-full bg-green-500 text-white py-2 rounded"
          >
            Assign Task
          </button>
        </div>
      )}

      <div className="mt-8">

  <h2 className="text-xl font-bold text-black mb-4">
    Task List ({filter})
  </h2>

  {filteredTasks.length === 0 ? (
    <p className="text-gray-500">No tasks found</p>
  ) : (
    filteredTasks.map((task) => (
      <div
        key={task._id}
        className="bg-white p-4 mb-3 rounded-xl shadow border"
      >
        <p className="font-semibold text-black text-lg">
          {task.title}
        </p>

        <p className="text-gray-700">
          Status:{" "}
          <span className="font-semibold">
            {getStatus(task)}
          </span>
        </p>

        <p className="text-gray-700">
          Priority: {task.priority}
        </p>

        <p className="text-gray-700">
          Deadline:{" "}
          {task.deadline
            ? new Date(task.deadline).toDateString()
            : "N/A"}
        </p>
      </div>
    ))
  )}

</div>

      {/* 🔥 LOGOUT BUTTON */}
      <button
        onClick={() => signOut({ callbackUrl: "/login" })}
        className="fixed bottom-5 left-5 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded shadow"
      >
        Logout
      </button>
    </div>
  );
}