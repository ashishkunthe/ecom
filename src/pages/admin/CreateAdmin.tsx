import React, { useState } from "react";
import axiosClient from "../../utils/axiosClient";

export default function CreateAdmin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await axiosClient.post("/auth/admin-register", {
        email,
        password,
      });
      alert(res.data.message || "Admin created");
      setEmail("");
      setPassword("");
    } catch (err: any) {
      alert(err?.response?.data?.message || "Create admin failed");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="w-full max-w-md bg-white rounded-xl shadow-xl p-8 border">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Create Admin</h2>

        <form onSubmit={submit} className="space-y-5">
          {/* EMAIL */}
          <div>
            <label className="text-gray-700 text-sm font-medium">Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              className="w-full mt-1 p-3 rounded-lg border border-gray-300 
              focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="text-gray-700 text-sm font-medium">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full mt-1 p-3 rounded-lg border border-gray-300 
              focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          {/* BUTTON */}
          <button
            className="w-full py-3 rounded-lg 
            bg-black text-white font-semibold tracking-wide
            shadow-lg hover:bg-neutral-900 active:bg-neutral-800
            transition-all duration-200"
          >
            Create Admin
          </button>
        </form>
      </div>
    </div>
  );
}
