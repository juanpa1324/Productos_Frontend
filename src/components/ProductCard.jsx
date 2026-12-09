import { Link } from "react-router";
import Tooltip from "@mui/material/Tooltip";
import { IoBagAddSharp, IoPencilSharp, IoTrashBinSharp } from "react-icons/io5";

import { useAuth } from "../context/UseAuthContext";
import { useProducts } from "../context/UseProductContext";
import { formatPrice } from "../formatPrice";

export default function ProductCard({ product, canEdit, onDelete, deleting }) {
  const { isAdmin } = useAuth();
  const { addToCart } = useProducts();

  return (
    <article className="min-w-0 rounded-lg bg-zinc-800 p-4">
      {canEdit && (
        <div className="mb-3 flex justify-end gap-2 border-b border-zinc-700 pb-3">
          <Tooltip title="Editar">
            <Link
              to={`/products/${product._id}`}
              aria-label={`Editar ${product.name}`}
              className="rounded bg-zinc-600 p-2 hover:bg-zinc-500"
            >
              <IoPencilSharp size={20} />
            </Link>
          </Tooltip>
          <Tooltip title="Borrar">
            <span>
              <button
                type="button"
                aria-label={`Borrar ${product.name}`}
                disabled={deleting}
                onClick={() => onDelete(product)}
                className="rounded bg-red-700 p-2 hover:bg-red-600 disabled:opacity-50"
              >
                <IoTrashBinSharp size={20} />
              </button>
            </span>
          </Tooltip>
        </div>
      )}
      {!isAdmin && (
        <div className="mb-3 flex justify-end border-b border-zinc-700 pb-3">
          <Tooltip title={product.quantity > 0 ? "Agregar al carrito" : "Agotado"}>
            <span>
              <button type="button" onClick={() => addToCart(product)}
                aria-label={`Agregar ${product.name} al carrito`}
                disabled={product.quantity < 1}
                className="rounded bg-green-700 p-2 hover:bg-green-600 disabled:opacity-50">
                <IoBagAddSharp size={20} />
              </button>
            </span>
          </Tooltip>
        </div>
      )}
      <img src={product.image} alt={product.name} loading="lazy"
        className="mx-auto h-48 w-full rounded object-contain" />
      <h2 className="mt-3 break-words text-xl font-semibold">{product.name}</h2>
      <p className="text-zinc-300">{formatPrice(product.price)}</p>
      <p className="text-zinc-300">Disponibles: {product.quantity}</p>
    </article>
  );
}
