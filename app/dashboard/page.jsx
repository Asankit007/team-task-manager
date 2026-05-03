"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Dashboard() {
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (!session) return;

    if (session.user.role === "admin") {
      router.push("/dashboard/admin");
    } else {
      router.push("/dashboard/member");
    }
  }, [session]);

  return <p>Loading...</p>;
}