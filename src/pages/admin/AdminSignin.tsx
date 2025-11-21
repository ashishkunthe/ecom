import React, { useState } from "react";
import axiosClient from "../../utils/axiosClient";
import { useNavigate } from "react-router-dom";
import { setAuth } from "../../utils/auth";

export default function AdminSignin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await axiosClient.post("/auth/admin-login", {
        email,
        password,
      });
      if (res.data.token) {
        setAuth(res.data.token, "admin");
        nav("/admin/products");
      } else {
        alert(res.data.message || "Login failed");
      }
    } catch (err: any) {
      alert(err?.response?.data?.message || "Admin login error");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white border shadow-lg rounded-2xl p-8">
        {/* ADMIN HEADER */}
        <div className="text-center mb-6">
          <div className="text-sm font-semibold text-gray-500 uppercase tracking-widest">
            Admin Portal
          </div>
          <h2 className="text-3xl font-semibold text-gray-900 mt-1">Sign In</h2>
        </div>

        {/* FORM */}
        <form onSubmit={submit} className="space-y-5">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Admin Email"
            className="w-full border rounded-xl px-4 py-3 text-gray-700 focus:ring-2 focus:ring-black focus:outline-none"
          />

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full border rounded-xl px-4 py-3 text-gray-700 focus:ring-2 focus:ring-black focus:outline-none"
          />

          <button className="w-full bg-black text-white py-3 rounded-xl text-lg font-medium hover:bg-gray-900 transition-all">
            Sign In
          </button>
        </form>

        {/* FOOTER */}
        <div className="mt-6 text-center text-xs text-gray-400">
          Authorized personnel only
        </div>
      </div>
    </div>
  );
}
