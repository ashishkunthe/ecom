import { Link } from "react-router-dom";

export default function Welcome() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center text-center px-6 bg-white">
      {/* Brand / Title */}
      <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight mb-3">
        Veyra Shop
      </h1>

      {/* Subtitle */}
      <p className="text-lg text-gray-600 max-w-xl mb-12">
        A clean, minimal e-commerce demo with products, cart, checkout & admin.
      </p>

      {/* Buttons */}
      <div className="flex flex-wrap gap-6 justify-center">
        <Link
          to="/signin"
          className="px-10 py-3 bg-black text-white text-lg font-medium rounded-full hover:bg-gray-900 transition-all duration-200"
        >
          Sign In
        </Link>

        <Link
          to="/signup"
          className="px-10 py-3 border border-gray-800 text-lg font-medium rounded-full hover:bg-gray-100 transition-all duration-200"
        >
          Sign Up
        </Link>

        <Link
          to="/admin/signin"
          className="text-sm text-gray-700 underline hover:text-black mt-2"
        >
          Admin Portal
        </Link>
      </div>
    </div>
  );
}
