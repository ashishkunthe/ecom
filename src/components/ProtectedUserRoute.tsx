import { type JSX } from "react";
import { Navigate } from "react-router-dom";
import { getToken } from "../utils/auth";

interface Props {
  children: JSX.Element;
}

export default function ProtectedUserRoute({ children }: Props) {
  const token = getToken();

  if (!token) {
    return <Navigate to="/signin" replace />;
  }
  return children;
}
