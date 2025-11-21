import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Welcome from "./pages/Welcome";
import Signin from "./pages/user/Signin";
import Signup from "./pages/user/Signup";
import Products from "./pages/user/Products";
import Cart from "./pages/user/Cart";
import Checkout from "./pages/user/Checkout";
import AdminSignin from "./pages/admin/AdminSignin";
import AddProduct from "./pages/admin/AddProduct";
import ProductList from "./pages/admin/ProductList";
import CreateAdmin from "./pages/admin/CreateAdmin";
import ProtectedUserRoute from "./components/ProtectedUserRoute";
import ProtectedAdminRoute from "./components/ProtectedAdminRoute";
import AdminStats from "./pages/admin/AdminStats";

function Layout() {
  const location = useLocation();

  // Routes where Navbar should NOT appear
  const hideNavbarRoutes = [
    "/signin",
    "/signup",
    "/admin/signin",
    "/admin/signup",
  ];

  const shouldHideNavbar = hideNavbarRoutes.includes(location.pathname);

  return (
    <>
      {!shouldHideNavbar && <Navbar />}

      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />

        <Route
          path="/products"
          element={
            <ProtectedUserRoute>
              <Products />
            </ProtectedUserRoute>
          }
        />
        <Route
          path="/cart"
          element={
            <ProtectedUserRoute>
              <Cart />
            </ProtectedUserRoute>
          }
        />
        <Route
          path="/checkout"
          element={
            <ProtectedUserRoute>
              <Checkout />
            </ProtectedUserRoute>
          }
        />

        <Route path="/admin/signin" element={<AdminSignin />} />

        <Route
          path="/admin/products"
          element={
            <ProtectedAdminRoute>
              <ProductList />
            </ProtectedAdminRoute>
          }
        />
        <Route
          path="/admin/add-product"
          element={
            <ProtectedAdminRoute>
              <AddProduct />
            </ProtectedAdminRoute>
          }
        />
        <Route
          path="/admin/create-admin"
          element={
            <ProtectedAdminRoute>
              <CreateAdmin />
            </ProtectedAdminRoute>
          }
        />
        <Route
          path="/admin/stats"
          element={
            <ProtectedAdminRoute>
              <AdminStats />
            </ProtectedAdminRoute>
          }
        />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
