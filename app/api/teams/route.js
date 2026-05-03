import { connectDB } from "@/lib/db";
import Team from "@/models/Team";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";

// 🔥 CREATE TEAM
export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);

    // 🔐 Only admin can create team
    if (!session || session.user.role !== "admin") {
      return Response.json({ error: "Unauthorized" }, { status: 403 });
    }

    const { name, members } = await req.json();

    if (!name || !members || members.length === 0) {
      return Response.json(
        { error: "Team name and members required" },
        { status: 400 }
      );
    }

    await connectDB();

    const team = await Team.create({
      name,
      members,
    });

    return Response.json(team);

  } catch (error) {
    console.error(error);
    return Response.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}

// 🔥 GET TEAMS (optional for later use)
export async function GET() {
  await connectDB();

  const teams = await Team.find().populate("members", "name email");

  return Response.json(teams);
}