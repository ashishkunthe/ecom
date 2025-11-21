import { useState } from "react";
import axiosClient from "../../utils/axiosClient";
import { setAuth } from "../../utils/auth";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function submit(e: any) {
    e.preventDefault();
    try {
      const res = await axiosClient.post("/auth/user-register", {
        name,
        email,
        password,
      });

      const token = res.data.token;

      if (token) {
        setAuth(token, "user");
        navigate("/products");
      } else {
        alert(res.data.message || "Signup failed");
      }
    } catch (err: any) {
      alert(err?.response?.data?.message || "Signup error");
    }
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <form
        onSubmit={submit}
        className="w-full max-w-md p-10 border border-gray-200 rounded-2xl shadow-sm"
      >
        <h2 className="text-3xl font-semibold text-gray-900 mb-8 text-center">
          Create Account
        </h2>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full Name"
          className="w-full border border-gray-300 p-3 rounded-lg mb-4 focus:outline-none focus:border-black"
        />

        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="w-full border border-gray-300 p-3 rounded-lg mb-4 focus:outline-none focus:border-black"
        />

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full border border-gray-300 p-3 rounded-lg mb-6 focus:outline-none focus:border-black"
        />

        <button className="w-full bg-black text-white p-3 rounded-full font-medium hover:bg-gray-900 transition">
          Sign Up
        </button>

        <p className="text-center text-sm text-gray-600 mt-6">
          Already have an account?{" "}
          <Link to="/signin" className="text-black font-medium hover:underline">
            Sign In
          </Link>
        </p>
      </form>
    </div>
  );
}
