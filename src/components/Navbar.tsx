import { Link, useNavigate } from "react-router-dom";
import { clearAuth, getToken, getRole } from "../utils/auth";

export default function Navbar() {
  const navigate = useNavigate();
  const token = getToken();
  const role = getRole();

  function handleLogout() {
    clearAuth();
    navigate("/");
  }

  return (
    <nav className="w-full bg-white shadow-sm border-b border-gray-200 px-8 py-4 flex justify-between items-center">
      {/* Brand */}
      <Link
        to="/"
        className="text-2xl font-bold tracking-wide text-gray-900 hover:text-black transition"
      >
        VEYRA
      </Link>

      {/* Middle Menu (E-commerce style) */}
      <div className="hidden md:flex items-center gap-8">
        {/* USER NAVIGATION */}
        {role === "user" && (
          <>
            <Link className="text-gray-700 hover:text-black" to="/products">
              Shop
            </Link>
            <Link className="text-gray-700 hover:text-black" to="/cart">
              Cart
            </Link>
          </>
        )}

        {/* ADMIN NAVIGATION */}
        {role === "admin" && (
          <>
            <Link
              className="text-gray-700 hover:text-black"
              to="/admin/products"
            >
              Products
            </Link>
            <Link
              className="text-gray-700 hover:text-black"
              to="/admin/add-product"
            >
              Add Product
            </Link>
            <Link to="/admin/stats" className="text-sm text-gray-700">
              Stats
            </Link>

            <Link
              className="text-gray-700 hover:text-black"
              to="/admin/create-admin"
            >
              Create Admin
            </Link>
          </>
        )}
      </div>

      {/* Right Side Actions */}
      <div className="flex items-center gap-6">
        {!token && (
          <>
            <Link className="text-gray-700 hover:text-black" to="/signin">
              Sign In
            </Link>
            <Link className="text-gray-700 hover:text-black" to="/signup">
              Sign Up
            </Link>
            <Link className="text-gray-700 hover:text-black" to="/admin/signin">
              Admin
            </Link>
          </>
        )}

        {token && (
          <button
            onClick={handleLogout}
            className="px-5 py-2 rounded-full bg-black text-white text-sm hover:bg-gray-900 transition"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
