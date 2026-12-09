import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { IoPersonOutline } from "react-icons/io5";
import { FaRegAddressCard } from "react-icons/fa";
import { MdPhoneIphone } from "react-icons/md";
import { useProducts } from "../context/UseProductContext";
import { GrFormNextLink, GrFormPreviousLink } from "react-icons/gr";
import Tooltip from "@mui/material/Tooltip";
import ConfirmModal from "./ConfirmModal";
import { addressSchema } from "../schemas/addressSchema";

const fields = [
  { name: "name", label: "Nombre completo", autoComplete: "shipping name", Icon: IoPersonOutline },
  { name: "address", label: "Dirección", autoComplete: "shipping street-address", Icon: FaRegAddressCard },
  { name: "phone", label: "Teléfono", autoComplete: "shipping tel", Icon: MdPhoneIphone, type: "tel" },
];

export default function AddAddress({ onFinalize }) {
  const { address, payment, updateAddress, updateStepOrder } = useProducts();
  const [confirmation, setConfirmation] = useState(null);
  const { register, handleSubmit, getValues, formState: { errors } } = useForm({
    defaultValues: { name: "", address: "", phone: "", ...address },
    resolver: zodResolver(addressSchema),
  });

  function saveAddress(values) {
    updateAddress(values);
    setConfirmation(values);
  }

  return (
    <section className="rounded-lg bg-zinc-800 p-4 sm:p-6">
      <h2 className="mb-4 text-xl font-bold">Dirección de envío</h2>
      <form onSubmit={handleSubmit(saveAddress)} noValidate className="space-y-3">
        {fields.map(({ name, label, autoComplete, Icon, type = "text" }) => (
          <div key={name}>
            <label htmlFor={`shipping-${name}`} className="block text-sm">{label}</label>
            <div className="relative mt-1">
              <Icon aria-hidden="true" className="pointer-events-none absolute left-3 top-3 text-zinc-400" />
              <input id={`shipping-${name}`} type={type} autoComplete={autoComplete}
                {...register(name)} aria-invalid={Boolean(errors[name])}
                aria-describedby={errors[name] ? `shipping-${name}-error` : undefined}
                className="w-full rounded bg-zinc-700 py-2 pl-9 pr-3" />
            </div>
            {errors[name] && (
              <p id={`shipping-${name}-error`} role="alert" className="mt-1 text-sm text-red-300">
                {errors[name].message}
              </p>
            )}
          </div>
        ))}
        <div className="flex flex-wrap justify-between gap-2">
          <Tooltip title="Volver al método de pago">
            <button type="button" onClick={() => { updateAddress(getValues()); updateStepOrder(2); }}
              className="flex items-center gap-2 rounded bg-zinc-700 px-4 py-2 hover:bg-zinc-600">
              <GrFormPreviousLink aria-hidden="true" /> Método de pago
            </button>
          </Tooltip>
          <Tooltip title="Confirmar el pedido">
            <button type="submit" className="flex items-center gap-2 rounded bg-zinc-700 px-4 py-2 text-yellow-300 hover:bg-zinc-600">
              Finalizar pedido <GrFormNextLink aria-hidden="true" />
            </button>
          </Tooltip>
        </div>
      </form>
      <ConfirmModal open={Boolean(confirmation)} onCancel={() => setConfirmation(null)}
        onConfirm={() => {
          if (!confirmation) return;
          setConfirmation(null);
          onFinalize({
            paymentMethod: "card",
            cardDetails: { cardNumber: payment.lastFour },
            shippingAddress: confirmation,
          });
        }}
        title="Confirmar pedido" text="¿Quieres registrar este pedido con entrega a domicilio?" />
    </section>
  );
}
