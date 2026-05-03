"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function MemberDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [tasks, setTasks] = useState([]);
  const [team, setTeam] = useState(null); // 🔥 NEW

  // 🔥 Fetch tasks + team
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
      return;
    }

    if (status === "authenticated") {
      // TASKS
      fetch("/api/tasks")
        .then((res) => {
          if (!res.ok) throw new Error("Unauthorized");
          return res.json();
        })
        .then((data) => {
          if (Array.isArray(data)) setTasks(data);
          else setTasks([]);
        })
        .catch(() => setTasks([]));

      // 🔥 TEAM FETCH
      fetch("/api/teams")
        .then((res) => res.json())
        .then((teams) => {
          const myTeam = teams.find((t) =>
            t.members.some(
              (m) => m._id === session.user.id
            )
          );

          setTeam(myTeam || null);
        });
    }
  }, [status]);

  const updateStatus = async (id, newStatus) => {
    await fetch(`/api/tasks/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });

    setTasks((prev) =>
      prev.map((t) =>
        t._id === id ? { ...t, status: newStatus } : t
      )
    );
  };

  if (status === "loading") {
    return <p className="p-10">Loading...</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-10 relative">

      {/* Header */}
      <h1 className="text-3xl font-bold text-black mb-2">
        My Tasks
      </h1>
      <p className="text-gray-600 mb-6">
        Welcome, {session?.user?.name}
      </p>

      {/* 🔥 TEAM BOX */}
      {team && (
        <div className="bg-purple-100 border border-purple-300 p-4 mb-6 rounded-xl">
          <h2 className="text-lg font-bold text-purple-800 mb-2">
            Team: {team.name}
          </h2>

          <p className="text-sm text-purple-700 mb-2">
            Members:
          </p>

          <div className="flex flex-wrap gap-2">
            {team.members.map((member) => (
              <span
                key={member._id}
                className="bg-purple-500 text-white px-2 py-1 rounded text-xs"
              >
                {member.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* No tasks */}
      {tasks.length === 0 && (
        <p className="text-gray-500">No tasks assigned.</p>
      )}

      <p className="text-black font-bold">All Tasks</p>
      

      {/* Task Cards */}
      {Array.isArray(tasks) &&
        tasks.map((task) => (
          <div
            key={task._id}
            className="bg-white p-5 mb-4 rounded-xl shadow"
          >
            <h2 className="text-lg font-semibold text-black">
              {task.title}
            </h2>

            <p className="text-gray-600 mb-2">
              {task.description || "No description"}
            </p>

            <p className="text-sm text-gray-700 mb-1">
              <span className="font-medium">Status:</span>{" "}
              {task.status}
            </p>

            <p className="text-sm text-gray-700 mb-3">
              <span className="font-medium">Deadline:</span>{" "}
              {task.deadline
                ? new Date(task.deadline).toDateString()
                : "N/A"}
            </p>

            <div className="flex gap-3">
              <button
                disabled={task.status !== "todo"}
                onClick={() =>
                  updateStatus(task._id, "in-progress")
                }
                className={`px-3 py-1 rounded text-white text-sm ${
                  task.status === "todo"
                    ? "bg-yellow-500 hover:bg-yellow-600"
                    : "bg-gray-400 cursor-not-allowed"
                }`}
              >
                In Progress
              </button>

              <button
                disabled={task.status !== "in-progress"}
                onClick={() =>
                  updateStatus(task._id, "done")
                }
                className={`px-3 py-1 rounded text-white text-sm ${
                  task.status === "in-progress"
                    ? "bg-green-500 hover:bg-green-600"
                    : "bg-gray-400 cursor-not-allowed"
                }`}
              >
                Completed
              </button>
            </div>
          </div>
        ))}

      {/* Logout */}
      <button
        onClick={() => signOut({ callbackUrl: "/login" })}
        className="fixed bottom-5 left-5 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded shadow"
      >
        Logout
      </button>
    </div>
  );
}