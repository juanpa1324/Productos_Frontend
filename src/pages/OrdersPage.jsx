import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getOrdersRequest } from "../api/orders";
import { errorMessages } from "../api/errorMessages";
import { useAuth } from "../context/UseAuthContext";
import OrderCard from "../components/OrderCard";

export default function OrdersPage() {
  const { isAdmin } = useAuth();
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    getOrdersRequest(controller.signal)
      .then(({ data }) => { if (!controller.signal.aborted) setOrders(data); })
      .catch((failure) => { if (!controller.signal.aborted) setError(errorMessages(failure).join(" ")); });
    return () => controller.abort();
  }, []);

  return (
    <section className="my-8 space-y-4">
      <h1 className="text-3xl font-bold">{isAdmin ? "Pedidos" : "Mis pedidos"}</h1>
      {error && <p role="alert" className="text-red-300">{error}</p>}
      {!orders && !error && <p role="status">Cargando pedidos…</p>}
      {orders?.length === 0 && (
        <p>Por ahora no hay pedidos. {!isAdmin && <Link to="/getallproducts" className="text-sky-300">Ver catálogo</Link>}</p>
      )}
      <div className="grid items-start gap-4 sm:grid-cols-2 md:grid-cols-3">
        {orders?.map((order) => (
          <OrderCard key={order._id} order={order} isAdmin={isAdmin}
            onUpdate={(updated) => setOrders((current) => current.map((item) =>
              item._id === updated._id ? { ...item, ...updated, user: item.user } : item))}
            onDelete={() => setOrders((current) => current.filter((item) => item._id !== order._id))} />
        ))}
      </div>
    </section>
  );
}
