import { IoCartOutline } from "react-icons/io5";
import { GiConfirmed } from "react-icons/gi";
import Tooltip from "@mui/material/Tooltip";
import { useProducts } from "../context/UseProductContext";
import CartTable from "./CartTable";

export default function CartResume() {
  const { updateStepOrder } = useProducts();

  return (
    <section className="mx-auto rounded-lg sm:w-4/5 bg-zinc-800 p-4 sm:p-6">
      <h2 className="mb-4 flex items-center justify-between gap-2 text-xl font-bold">
        Resumen de la compra <IoCartOutline aria-hidden="true" />
      </h2>
      <CartTable />
      <div className="mt-4 flex justify-end">
        <Tooltip title="Confirmar los productos del pedido">
          <button type="button" onClick={() => updateStepOrder(2)}
            className="flex items-center gap-2 rounded bg-yellow-400 px-4 py-2 font-semibold text-zinc-900 hover:bg-yellow-300">
            Confirmar <GiConfirmed aria-hidden="true" />
          </button>
        </Tooltip>
      </div>
    </section>
  );
}
