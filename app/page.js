import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen font-sans">
      
      <main className="flex w-full max-w-3xl flex-col items-center justify-center py-20 px-10 bg-white rounded-2xl shadow-xl">

        {/* Logo */}
        <Image
          src="/next.svg"
          alt="Logo"
          width={100}
          height={20}
          className="mb-6"
        />

        {/* Heading */}
        <h1 className="text-4xl font-bold text-gray-900 text-center mb-4">
          Team Task Manager
        </h1>

        {/* Subtext */}
        <p className="text-lg text-gray-600 text-center mb-8 max-w-md">
          Manage projects, assign tasks, and track progress with role-based access for Admin and Members.
        </p>

        {/* Buttons */}
        <div className="flex gap-4">
          
          <a
            href="/login"
            className="px-6 py-2 rounded-lg bg-blue-600 text-white font-medium shadow hover:bg-blue-700 transition"
          >
            Login
          </a>

          <a
            href="/signup"
            className="px-6 py-2 rounded-lg bg-green-500 text-white font-medium shadow hover:bg-green-600 transition"
          >
            Signup
          </a>

        </div>

      </main>
    </div>
  );
}