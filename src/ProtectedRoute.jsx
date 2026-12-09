import { Navigate, Outlet } from "react-router";
import { useAuth } from "./context/UseAuthContext";

function ProtectedRoute({ adminOnly = false, customerOnly = false }) {
  const { isAuthenticated, isLoading, isAdmin } = useAuth();

  //Si se está cargando los datos de la app se retorna el texto loading en un <h1>
  if (isLoading) return <h1>Cargando...</h1>;

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  if (adminOnly && !isAdmin) return <Navigate to="/getallproducts" replace />;

  if (customerOnly && isAdmin) return <Navigate to="/products" replace />;

  return <Outlet />;
}

export default ProtectedRoute;
