import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { IoCardOutline, IoPersonOutline } from "react-icons/io5";
import { BsCalendar2Date } from "react-icons/bs";
import { FaCcMastercard } from "react-icons/fa";
import { GrFormNextLink, GrFormPreviousLink } from "react-icons/gr";
import Tooltip from "@mui/material/Tooltip";
import { useAuth } from "../context/UseAuthContext";
import { useProducts } from "../context/UseProductContext";
import ConfirmModal from "./ConfirmModal";
import { paymentSchema } from "../schemas/paymentSchema";

const digits = (value, limit) => value.replace(/\D/g, "").slice(0, limit);

const cardFields = [
  { name: "cardNumber", label: "Número de tarjeta", Icon: IoCardOutline, inputMode: "numeric",
    format: (value) => digits(value, 19).match(/.{1,4}/g)?.join(" ") ?? "" },
  { name: "cardName", label: "Nombre del titular", Icon: IoPersonOutline, maxLength: 50 },
  { name: "expirationDate", label: "Vencimiento", placeholder: "MM/AA", Icon: BsCalendar2Date,
    inputMode: "numeric", format: (value) => digits(value, 4).replace(/^(\d{2})(\d)/, "$1/$2") },
  { name: "ccv", label: "Código de seguridad", Icon: FaCcMastercard, inputMode: "numeric",
    type: "password", format: (value) => digits(value, 3) },
];

const pickupFields = [
  { name: "userName", label: "Nombre de quien recoge", Icon: IoPersonOutline, maxLength: 50 },
];

export default function AddPayment({ onFinalize }) {
  const { user } = useAuth();
  const { payment, updatePayment, updateStepOrder } = useProducts();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { register, handleSubmit, control, reset, setValue, formState: { errors } } = useForm({
    resolver: zodResolver(paymentSchema),
    shouldUnregister: true,
    defaultValues: { paymentMethod: payment.paymentMethod ?? "pickup", userName: user?.username ?? "" },
  });
  const method = useWatch({ control, name: "paymentMethod" });
  const fields = method === "card" ? cardFields : pickupFields;
  const methodField = register("paymentMethod");

  function submit(values) {
    if (values.paymentMethod === "card") {
      updatePayment({ paymentMethod: "card", lastFour: values.cardNumber.slice(-4) });
      updateStepOrder(3);
    } else {
      onFinalize(values);
    }
  }

  return (
    <section className="rounded-lg bg-zinc-800 p-4 sm:p-6">
      <h2 id="payment-heading" tabIndex={-1} className="mb-4 text-xl font-bold">Método de pago</h2>
      <form noValidate autoComplete="off" onSubmit={handleSubmit(method === "card" ? submit : () => setIsModalOpen(true))} className="space-y-4">
        <fieldset className="flex flex-wrap gap-4">
          <legend className="sr-only">Elige un método</legend>
          {[["pickup", "Recoger en tienda"], ["card", "Pago con tarjeta"]].map(([value, label]) => (
            <label key={value} className="flex items-center gap-2">
              <input {...methodField} type="radio" value={value}
                onChange={() => {
                  reset({ paymentMethod: value, userName: user?.username ?? "" });
                }} />
              {label}
            </label>
          ))}
        </fieldset>
        {method === "card" && (
          <div>
            <h3 className="font-semibold">Datos de la tarjeta</h3>
            <p className="text-sm text-zinc-300">Usa una tarjeta de prueba. El pedido se registra sin efectuar un cobro.</p>
          </div>
        )}
        <div className="grid gap-3 sm:grid-cols-2">
          {fields.map(({ name, label, Icon, format, ...props }) => (
            <div key={name}>
              <label htmlFor={`payment-${name}`} className="block text-sm">{label}</label>
              <div className="relative mt-1">
                <Icon aria-hidden="true" className="pointer-events-none absolute left-3 top-3 text-zinc-400" />
                <input id={`payment-${name}`} {...props}
                  {...register(name, {
                    onChange: format && ((event) => setValue(name, format(event.target.value), {
                      shouldValidate: Boolean(errors[name]),
                    })),
                  })}
                  aria-invalid={Boolean(errors[name])}
                  aria-describedby={errors[name] ? `payment-${name}-error` : undefined}
                  className="w-full rounded bg-zinc-700 py-2 pl-9 pr-3" />
              </div>
              {errors[name] && <p id={`payment-${name}-error`} role="alert" className="text-sm text-red-300">{errors[name].message}</p>}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap justify-between gap-2">
          <Tooltip title="Volver al resumen del pedido">
            <button type="button" onClick={() => updateStepOrder(1)} className="flex items-center gap-2 rounded bg-zinc-700 px-4 py-2 hover:bg-zinc-600">
              <GrFormPreviousLink aria-hidden="true" /> Revisar pedido
            </button>
          </Tooltip>
          <Tooltip title={method === "card" ? "Continuar a la dirección de envío" : "Confirmar el pedido"}>
            <button type="submit" className="flex items-center gap-2 rounded bg-lime-400 px-4 py-2 font-semibold text-zinc-900 hover:bg-lime-300">
              {method === "card" ? "Agregar dirección" : "Finalizar pedido"} <GrFormNextLink aria-hidden="true" />
            </button>
          </Tooltip>
        </div>
      </form>
      <ConfirmModal open={isModalOpen} onCancel={() => setIsModalOpen(false)}
        onConfirm={() => {
          setIsModalOpen(false);
          void handleSubmit(submit)();
        }}
        title="Confirmar pedido" text="¿Quieres registrar este pedido para recoger en tienda?" />
    </section>
  );
}
