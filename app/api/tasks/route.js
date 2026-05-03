import { connectDB } from "@/lib/db";
import Task from "@/models/Task";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";


// 🔥 CREATE TASK (ADMIN ONLY)
export async function POST(req) {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "admin") {
    return Response.json({ error: "Unauthorized" }, { status: 403 });
  }

  const { title, description, assignedTo, deadline, priority } =
    await req.json();

  await connectDB();

  const task = await Task.create({
    title,
    description,
    assignedTo,
    deadline,
    priority,
    createdBy: session.user.id,
  });

  return Response.json(task);
}


// 🔥 GET TASKS
export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();

  let tasks;

  if (session.user.role === "admin") {
    tasks = await Task.find().populate("assignedTo", "name email");
  } else {
    tasks = await Task.find({
      assignedTo: session.user.id,
    });
  }

  return Response.json(tasks);
}