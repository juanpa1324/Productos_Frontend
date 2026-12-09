import { Link, useNavigate } from "react-router";
import { IoBagCheckOutline, IoCartOutline } from "react-icons/io5";
import Tooltip from "@mui/material/Tooltip";
import { useProducts } from "../context/UseProductContext";
import CartTable from "./CartTable";

export default function Cart() {
  const { totalProducts } = useProducts();
  const navigate = useNavigate();

  return (
    <section className="mx-auto my-8 max-w-3xl rounded-lg bg-zinc-800 p-4 sm:p-6">
      <h1 className="mb-4 flex items-center gap-2 text-2xl font-bold">
        <IoCartOutline aria-hidden="true" /> Carrito de compras
      </h1>
      <CartTable editable />
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <Link to="/getallproducts" className="text-sky-300 hover:underline">Volver al catálogo</Link>
        <Tooltip title="Procesar compra">
          <span>
            <button type="button" disabled={totalProducts === 0} onClick={() => navigate("/sale")}
              className="flex items-center gap-2 rounded bg-green-700 px-4 py-2 hover:bg-green-600 disabled:opacity-50">
              <IoBagCheckOutline aria-hidden="true" /> Procesar
            </button>
          </span>
        </Tooltip>
      </div>
    </section>
  );
}
