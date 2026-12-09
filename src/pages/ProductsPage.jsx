import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useProducts } from "../context/UseProductContext";
import { errorMessages } from "../api/errorMessages";
import ProductCard from "../components/ProductCard";

export default function ProductsPage({ catalog = false }) {
  return <ProductList key={String(catalog)} catalog={catalog} />;
}

function ProductList({ catalog }) {
  const { products, getProducts, deleteProduct } = useProducts();
  const [loaded, setLoaded] = useState(false);
  const [errors, setErrors] = useState([]);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    getProducts(catalog, controller.signal)
      .catch((error) => {
        if (!controller.signal.aborted) setErrors(errorMessages(error));
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoaded(true);
      });
    return () => controller.abort();
  }, [catalog, getProducts]);

  async function handleDelete(product) {
    if (!window.confirm(`¿Eliminar «${product.name}»?`)) return;
    setDeletingId(product._id);
    try {
      await deleteProduct(product._id);
      toast.success("Producto eliminado");
    } catch (error) {
      toast.error(errorMessages(error).join(" "));
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <section className="pb-8">
      <h1 className="my-5 text-3xl font-bold">{catalog ? "Catálogo de productos" : "Mis productos"}</h1>
      {!loaded && <p role="status">Cargando productos…</p>}
      {errors.length > 0 && <p role="alert" className="text-red-300">{errors.join(" ")}</p>}
      {loaded && errors.length === 0 && (
        products.length === 0 ? <p>Por ahora no hay productos.</p> : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} canEdit={!catalog}
                onDelete={handleDelete} deleting={deletingId !== null} />
            ))}
          </div>
        )
      )}
    </section>
  );
}
