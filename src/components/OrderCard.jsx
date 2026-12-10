import { useState } from "react";
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from "@headlessui/react";
import { FaBox, FaCheckCircle, FaTimesCircle, FaTruck } from "react-icons/fa";
import { toast } from "react-toastify";
import { deleteOrderRequest, updateOrderStatusRequest } from "../api/orders";
import { errorMessages } from "../api/errorMessages";
import { formatPrice } from "../formatPrice";
import ConfirmModal from "./ConfirmModal";

const statuses = {
  received: { label: "Recibido", Icon: FaBox, color: "text-sky-300" },
  confirmed: { label: "Confirmado", Icon: FaCheckCircle, color: "text-green-300" },
  cancelled: { label: "Cancelado", Icon: FaTimesCircle, color: "text-red-300" },
  delivered: { label: "Entregado", Icon: FaTruck, color: "text-lime-300" },
};
const paymentLabels = { card: "Tarjeta de prueba", pickup: "Recoger en tienda", transfer: "Transferencia", cash: "Efectivo" };
const dateFormat = new Intl.DateTimeFormat("es-MX", { dateStyle: "medium", timeStyle: "short" });

export default function OrderCard({ order, isAdmin, onUpdate, onDelete }) {
  const [action, setAction] = useState(null);
  const [pending, setPending] = useState(false);
  const { label, Icon, color } = statuses[order.status];
  const canChange = order.status !== "cancelled" && order.status !== "delivered";
  const shipping = order.payment.shippingAddress;
  const tabs = ["Información", "Productos", "Pago", ...(shipping ? ["Envío"] : [])];

  async function changeStatus(status) {
    setAction(null);
    setPending(true);
    try {
      const { data } = await updateOrderStatusRequest(order._id, status);
      onUpdate(data);
      toast.success("Estado del pedido actualizado.");
    } catch (error) {
      toast.error(errorMessages(error).join(" "));
    } finally {
      setPending(false);
    }
  }

  async function deleteOrder() {
    setAction(null);
    setPending(true);
    try {
      await deleteOrderRequest(order._id);
      onDelete();
      toast.success("Pedido eliminado.");
    } catch (error) {
      toast.error(errorMessages(error).join(" "));
      setPending(false);
    }
  }

  return (
    <article className="min-w-0 rounded-lg bg-zinc-800 p-4">
      <header className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="font-semibold">Pedido <span className="break-all font-mono">#{order._id}</span></h2>
          <time dateTime={order.createdAt} className="text-sm text-zinc-300">{dateFormat.format(new Date(order.createdAt))}</time>
        </div>
        <span className={`flex items-center gap-1 text-sm ${color}`}><Icon aria-hidden="true" />{label}</span>
      </header>
      {isAdmin && order.user?.username && <p className="mb-3 text-sm text-zinc-300">Cliente: {order.user.username}</p>}
      <TabGroup>
        <TabList className="mb-3 flex flex-wrap gap-1">
          {tabs.map((tab) => <Tab key={tab} className="rounded px-2 py-1 text-sm data-selected:bg-zinc-600">{tab}</Tab>)}
        </TabList>
        <TabPanels>
          <TabPanel>
            <dl className="space-y-1 text-sm">
              {[["Unidades", order.totalProducts], ["Subtotal", formatPrice(order.subtotal)],
                ["IVA", formatPrice(order.iva)], ["Total", formatPrice(order.total)]].map(([name, value]) => (
                <div key={name} className="flex justify-between gap-2"><dt>{name}</dt><dd>{value}</dd></div>
              ))}
            </dl>
            {isAdmin && (
              <label className="mt-3 flex items-center justify-between gap-2 text-sm">
                Estado del pedido
                <select value={order.status} disabled={pending || !canChange} className="rounded bg-zinc-700 p-2"
                  onChange={(event) => {
                    const status = event.target.value;
                    if (status === "cancelled") setAction("cancel");
                    else void changeStatus(status);
                  }}>
                  {Object.entries(statuses).map(([value, { label }]) => <option key={value} value={value}>{label}</option>)}
                </select>
              </label>
            )}
          </TabPanel>
          <TabPanel className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead><tr><th scope="col">Producto</th><th scope="col">Cant.</th><th scope="col">Precio</th><th scope="col">Subtotal</th></tr></thead>
              <tbody>{order.items.map((item) => (
                <tr key={item.productId} className="border-t border-zinc-600">
                  <th scope="row" className="py-2 pr-2 font-normal">{item.name}</th>
                  <td className="pr-2">{item.quantity}</td><td className="pr-2">{formatPrice(item.price)}</td>
                  <td>{formatPrice(item.price * item.quantity)}</td>
                </tr>
              ))}</tbody>
            </table>
          </TabPanel>
          <TabPanel className="space-y-1 text-sm">
            <p>{paymentLabels[order.payment.method]}</p>
            {order.payment.lastFour && <p>Terminación: •••• {order.payment.lastFour}</p>}
            {order.payment.userName && <p>Recoge: {order.payment.userName}</p>}
          </TabPanel>
          {shipping && (
            <TabPanel className="space-y-1 break-words text-sm">
              <p>{shipping.name}</p><p>{shipping.address}</p><p>{shipping.phone}</p>
            </TabPanel>
          )}
        </TabPanels>
      </TabGroup>
      <div className="mt-4 flex justify-end gap-2">
        {canChange && <button type="button" disabled={pending} onClick={() => setAction("cancel")}
          className="rounded bg-zinc-700 px-3 py-2 text-sm text-red-200 disabled:opacity-50">Cancelar pedido</button>}
        {isAdmin && order.status === "cancelled" && <button type="button" disabled={pending} onClick={() => setAction("delete")}
          className="rounded bg-red-700 px-3 py-2 text-sm disabled:opacity-50">Eliminar pedido</button>}
      </div>
      <ConfirmModal open={Boolean(action)} onCancel={() => setAction(null)}
        onConfirm={() => action === "cancel" ? void changeStatus("cancelled") : void deleteOrder()}
        title={action === "cancel" ? "Cancelar pedido" : "Eliminar pedido"}
        text={action === "cancel" ? "Las unidades del pedido volverán a las existencias." : "El pedido se quitará del historial."} />
    </article>
  );
}
