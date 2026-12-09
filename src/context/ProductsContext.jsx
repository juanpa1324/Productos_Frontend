import { useCallback, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { ProductContext } from "./UseProductContext";
import {
  createProductRequest,
  deleteProductRequest,
  getProductsRequest,
  updateProductRequest,
} from "../api/products";

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [address, setAddress] = useState({});
  const [payment, setPayment] = useState({});
  const [stepOrder, updateStepOrder] = useState(1);

  const { totalProducts, subtotal, iva, total } = useMemo(() => {
    const { units, amount } = cart.reduce((totals, item) => ({
      units: totals.units + item.toSell,
      amount: totals.amount + item.price * item.toSell,
    }), { units: 0, amount: 0 });
    const subtotalCents = Math.round(amount * 100);
    const ivaCents = Math.round(subtotalCents * 0.16);
    return {
      totalProducts: units,
      subtotal: subtotalCents / 100,
      iva: ivaCents / 100,
      total: (subtotalCents + ivaCents) / 100,
    };
  }, [cart]);

  function addToCart(product) {
    const item = cart.find(({ _id }) => _id === product._id);
    if ((item?.toSell ?? 0) >= product.quantity) {
      toast.warning("Alcanzaste el máximo disponible para este producto.");
      return;
    }
    setCart((current) => {
      const existing = current.find(({ _id }) => _id === product._id);
      if (!existing) return [...current, { ...product, toSell: 1 }];
      if (existing.toSell >= product.quantity) return current;
      return current.map((entry) => entry._id === product._id
        ? { ...product, toSell: entry.toSell + 1 }
        : entry);
    });
    toast.success("Producto agregado al carrito.");
  }

  function incProduct(id) {
    const item = cart.find(({ _id }) => _id === id);
    if (item) addToCart(item);
  }

  function decProduct(id) {
    const item = cart.find(({ _id }) => _id === id);
    if (!item) return;
    if (item.toSell === 1) {
      removeProduct(id);
      return;
    }
    setCart((current) => current.map((entry) => entry._id === id
      ? { ...entry, toSell: entry.toSell - 1 }
      : entry).filter((entry) => entry.toSell > 0));
  }

  function removeProduct(id) {
    setCart((current) => current.filter((item) => item._id !== id));
    toast.warn("Producto eliminado del carrito.");
  }

  function removeOrderedItems(items) {
    const quantities = new Map(items.map(({ productId, quantity }) => [productId, quantity]));
    setCart((current) => current.flatMap((item) => {
      if (!quantities.has(item._id)) return [item];
      const toSell = item.toSell - quantities.get(item._id);
      return toSell > 0 ? [{ ...item, toSell }] : [];
    }));
  }

  function updateAddress(values) {
    setAddress(values);
  }

  function updatePayment(values) {
    setPayment(values);
  }

  const initOrder = useCallback(() => {
    setAddress({});
    setPayment({});
    updateStepOrder(1);
  }, []);

  const getProducts = useCallback(async (catalog, signal) => {
    const { data } = await getProductsRequest(catalog, signal);
    if (!signal?.aborted) setProducts(data);
  }, []);

  async function createProduct(product) {
    const { data } = await createProductRequest(product);
    setProducts((current) => [...current, data]);
  }

  async function updateProduct(id, product, replaceImage) {
    const { data } = await updateProductRequest(id, product, replaceImage);
    setProducts((current) => current.map((item) => item._id === id ? data : item));
  }

  async function deleteProduct(id) {
    await deleteProductRequest(id);
    setProducts((current) => current.filter((item) => item._id !== id));
  }

  return (
    <ProductContext.Provider value={{
      products, getProducts, createProduct, updateProduct, deleteProduct,
      cart, totalProducts, subtotal, iva, total, addToCart, incProduct, decProduct, removeProduct, removeOrderedItems,
      address, updateAddress, payment, updatePayment, initOrder, stepOrder, updateStepOrder,
    }}>
      {children}
    </ProductContext.Provider>
  );
}
