import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { toast } from "react-toastify";
import { createOrderRequest } from "../api/orders";
import { errorMessages } from "../api/errorMessages";
import AddAddress from "../components/AddAddress";
import AddPayment from "../components/AddPayment";
import CartResume from "../components/CartResume";
import { useProducts } from "../context/UseProductContext";

const steps = ["Confirmar pedido", "Método de pago", "Dirección", "Finalizar"];

export default function SalesPage() {
  const navigate = useNavigate();
  const { cart, totalProducts, stepOrder, updateStepOrder, initOrder, removeOrderedItems } = useProducts();
  const inFlight = useRef(false);
  const mounted = useRef(false);
  const stepContent = useRef(null);
  const [pendingOrder, setPendingOrder] = useState(null);
  const [failure, setFailure] = useState(null);

  useEffect(() => {
    mounted.current = true;
    initOrder();
    return () => { mounted.current = false; };
  }, [initOrder]);

  useEffect(() => {
    stepContent.current?.focus();
  }, [stepOrder]);

  useEffect(() => {
    if (!totalProducts && stepOrder !== 4) navigate("/cart", { replace: true });
  }, [totalProducts, stepOrder, navigate]);

  async function sendOrder(order) {
    if (inFlight.current) return;
    inFlight.current = true;
    setFailure(null);
    setPendingOrder(order);
    updateStepOrder(4);
    try {
      await createOrderRequest(order);
      removeOrderedItems(order.items);
      if (!mounted.current) return;
      toast.success("Pedido registrado.");
      navigate("/orders", { replace: true });
    } catch (error) {
      if (!mounted.current) return;
      const status = error.response?.status;
      setFailure({ message: errorMessages(error).join(" "), canEdit: status >= 400 && status < 500 && status !== 429 });
    } finally {
      inFlight.current = false;
    }
  }

  function finalizeOrder(payment) {
    void sendOrder({
      requestId: crypto.randomUUID(),
      items: cart.map(({ _id, toSell }) => ({ productId: _id, quantity: toSell })),
      payment,
    });
  }

  if (totalProducts === 0) return null;

  return (
    <div className="mx-auto my-8 max-w-3xl space-y-4">
      {stepOrder !== 4 && <Link to="/cart" className="text-sky-300 hover:underline">Volver al carrito</Link>}
      <ol aria-label="Pasos del pedido" className="grid grid-cols-4 gap-1 text-center text-xs sm:text-sm">
        {steps.map((label, index) => (
          <li key={label} aria-current={stepOrder === index + 1 ? "step" : undefined}
            className={`border-b-4 px-1 pb-2 ${stepOrder > index ? "border-sky-400 text-white" : "border-zinc-600 text-zinc-300"}`}>
            <span className={`mx-auto mb-2 flex size-7 items-center justify-center rounded-full font-bold
              ${stepOrder > index ? "bg-sky-600" : "bg-zinc-700"}`}>{index + 1}</span>
            {label}
          </li>
        ))}
      </ol>
      <div ref={stepContent} tabIndex={-1} className="focus:outline-none">
        {stepOrder === 1 && <CartResume />}
        {stepOrder === 2 && <AddPayment onFinalize={finalizeOrder} />}
        {stepOrder === 3 && <AddAddress onFinalize={finalizeOrder} />}
        {stepOrder === 4 && (failure ? (
          <div className="rounded-lg bg-zinc-800 p-4">
            <p role="alert" className="text-red-300">{failure.message}</p>
            <div className="mt-3 flex flex-wrap gap-3">
              <button type="button" className="rounded bg-zinc-700 px-4 py-2"
                onClick={() => void sendOrder(pendingOrder)}>Reintentar</button>
              {failure.canEdit && <Link to="/cart" className="self-center text-sky-300">Revisar carrito</Link>}
            </div>
          </div>
        ) : <p role="status">Registrando pedido…</p>)}
      </div>
    </div>
  );
}
