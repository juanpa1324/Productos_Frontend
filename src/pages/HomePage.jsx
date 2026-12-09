import { Link } from "react-router";
import { useAuth } from "../context/UseAuthContext";

export default function HomePage() {
  const { isAuthenticated, isAdmin } = useAuth();
  return (
    <section className="mx-auto my-12 max-w-xl rounded-lg bg-zinc-800 p-8">
      <h1 className="mb-4 text-3xl font-bold">Sistema de Productos</h1>
      <p className="mb-6 text-zinc-300">Consulta el catálogo de productos y sus existencias.</p>
      <Link to={isAuthenticated ? (isAdmin ? "/products" : "/getallproducts") : "/login"}
        className="inline-block rounded bg-zinc-600 px-4 py-2 hover:bg-zinc-500">
        {isAuthenticated ? "Ver productos" : "Iniciar sesión"}
      </Link>
    </section>
  );
}
