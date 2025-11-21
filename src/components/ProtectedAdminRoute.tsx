import { Navigate } from "react-router-dom";
import { getToken } from "../utils/auth";
import type { JSX } from "react";

interface Props {
  children: JSX.Element;
}

export default function ProtectedAdminRoute({ children }: Props) {
  const token = getToken();

  if (!token) {
    return <Navigate to="/welcome" replace />;
  }
  return children;
}
