import { Navigate } from "react-router";
import { useAuth } from "../context/UseAuthContext";

export default function NotFound() {
  const { isAdmin, isAuthenticated, isLoading } = useAuth();
  if (isLoading) return <p role="status">Cargando…</p>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <Navigate to={isAdmin ? "/products" : "/getallproducts"} replace />;
}
