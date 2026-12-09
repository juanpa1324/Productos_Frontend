import { IoAdd, IoRemove, IoTrashBinOutline } from "react-icons/io5";
import { useProducts } from "../context/UseProductContext";
import { formatPrice } from "../formatPrice";

export default function CartTable({ editable = false }) {
  const { cart, totalProducts, subtotal, iva, total, incProduct, decProduct, removeProduct } = useProducts();

  return (
    <>
      {cart.length === 0 ? (
        <p className="py-4 text-green-300">El carrito está vacío.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-600 text-left text-zinc-300">
                <th scope="col" className="p-2">Cantidad</th>
                <th scope="col" className="p-2">Producto</th>
                <th scope="col" className="p-2 text-right">Precio</th>
                <th scope="col" className="p-2 text-right">Subtotal</th>
                {editable && <th scope="col" className="p-2 text-right">Opciones</th>}
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item._id} className="border-b border-zinc-700">
                  <td className="p-2">
                    <div className="flex items-center gap-2">
                      {editable && (
                        <button type="button" aria-label={`Restar una unidad de ${item.name}`}
                          onClick={() => decProduct(item._id)} className="rounded bg-zinc-700 p-1 hover:bg-zinc-600">
                          <IoRemove size={16} />
                        </button>
                      )}
                      {item.toSell}
                      {editable && (
                        <button type="button" aria-label={`Sumar una unidad de ${item.name}`}
                          onClick={() => incProduct(item._id)} className="rounded bg-green-700 p-1 hover:bg-green-600">
                          <IoAdd size={16} />
                        </button>
                      )}
                    </div>
                  </td>
                  <th scope="row" className="p-2 text-left font-medium">{item.name}</th>
                  <td className="p-2 text-right tabular-nums">{formatPrice(item.price)}</td>
                  <td className="p-2 text-right tabular-nums">{formatPrice(item.price * item.toSell)}</td>
                  {editable && (
                    <td className="p-2 text-right">
                      <button type="button" aria-label={`Quitar ${item.name} del carrito`}
                        onClick={() => removeProduct(item._id)} className="rounded p-1 text-yellow-300 hover:bg-zinc-700">
                        <IoTrashBinOutline size={18} />
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <dl className="mt-4 space-y-1 text-sm" aria-live="polite">
        <div className="flex justify-between gap-3"><dt>Total de productos</dt><dd>{totalProducts}</dd></div>
        <div className="flex justify-between gap-3"><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
        <div className="flex justify-between gap-3"><dt>IVA (16 %)</dt><dd>{formatPrice(iva)}</dd></div>
        <div className="flex justify-between gap-3 font-semibold"><dt>Total</dt><dd>{formatPrice(total)}</dd></div>
      </dl>
    </>
  );
}
