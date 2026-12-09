import { Link } from "react-router";
import Tooltip from "@mui/material/Tooltip";
import { IoCartOutline } from "react-icons/io5";
import { useProducts } from "../context/UseProductContext";

export default function CartLink() {
  const { totalProducts } = useProducts();
  return (
    <Tooltip title="Carrito de compras">
      <Link to="/cart" aria-label={`Carrito de compras, ${totalProducts} unidades`}
        className="relative rounded p-2 hover:bg-zinc-600">
        <IoCartOutline size={24} />
        {totalProducts > 0 && (
          <span aria-hidden="true" className="absolute -right-1 -top-1 min-w-5 rounded-full bg-yellow-400 px-1 text-center text-xs font-bold text-zinc-900">
            {totalProducts}
          </span>
        )}
      </Link>
    </Tooltip>
  );
}
