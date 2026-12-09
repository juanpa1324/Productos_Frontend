import { Navigate, useParams } from "react-router";

export default function ValidateProductId({ children }) {
  const { id } = useParams();
  return /^[a-f\d]{24}$/i.test(id ?? "") ? children : <Navigate to="/products" replace />;
}
