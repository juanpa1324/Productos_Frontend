import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { IoBagAdd, IoBagCheck, IoCloseSharp } from "react-icons/io5";
import Tooltip from "@mui/material/Tooltip";
import { toast } from "react-toastify";
import { getProductRequest } from "../api/products";
import { errorMessages } from "../api/errorMessages";
import { useProducts } from "../context/UseProductContext";
import { productFields, productSchema } from "../schemas/productSchema";
import uploadIcon from "../assets/addphoto.svg";

const allowedImages = ["image/jpeg", "image/png", "image/webp"];

export default function ProductsFormPage() {
  const { id } = useParams();
  return <ProductForm key={id ?? "new"} id={id} />;
}

function ProductForm({ id }) {
  const navigate = useNavigate();
  const { createProduct, updateProduct } = useProducts();
  const { register, reset, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    defaultValues: { name: "", price: 0, quantity: 0 },
    resolver: zodResolver(productSchema),
  });
  const [product, setProduct] = useState(null);
  const [loadError, setLoadError] = useState("");
  const [saveErrors, setSaveErrors] = useState([]);
  const [selection, setSelection] = useState(null);

  useEffect(() => {
    if (!id) return;
    const controller = new AbortController();
    getProductRequest(id, controller.signal)
      .then(({ data }) => {
        if (controller.signal.aborted) return;
        reset({ name: data.name, price: data.price, quantity: data.quantity });
        setProduct(data);
      })
      .catch((error) => {
        if (!controller.signal.aborted) setLoadError(errorMessages(error).join(" "));
      });
    return () => controller.abort();
  }, [id, reset]);

  useEffect(() => () => {
    if (selection) URL.revokeObjectURL(selection.url);
  }, [selection]);

  function selectImage(event) {
    const file = event.target.files[0];
    if (!file) return;
    if (!allowedImages.includes(file.type) || file.size > 5 * 1024 * 1024) {
      event.target.value = "";
      setSelection(null);
      toast.error("Selecciona una imagen JPEG, PNG o WebP de hasta 5 MB.");
      return;
    }
    setSelection({ file, url: URL.createObjectURL(file) });
  }

  const onSubmit = handleSubmit(async (values) => {
    setSaveErrors([]);
    if (!selection && !product?.image) {
      toast.error("Selecciona una imagen para el producto.");
      return;
    }
    try {
      if (selection) {
        const body = new FormData();
        for (const [name, value] of Object.entries(values)) body.append(name, String(value));
        body.append("image", selection.file);
        if (id) await updateProduct(id, body, true);
        else await createProduct(body);
      } else {
        await updateProduct(id, values, false);
      }
      toast.success(id ? "Producto actualizado" : "Producto agregado");
      navigate("/products");
    } catch (error) {
      setSaveErrors(errorMessages(error));
    }
  });

  if (loadError) return <p role="alert" className="text-red-300">{loadError}</p>;
  if (id && !product) return <p role="status">Cargando producto…</p>;

  return (
    <section className="mx-auto my-8 max-w-md rounded-lg bg-zinc-800 p-6">
      <h1 className="mb-4 text-2xl font-bold">{id ? "Actualizar producto" : "Agregar producto"}</h1>
      {saveErrors.length > 0 && <p role="alert" className="mb-3 text-red-300">{saveErrors.join(" ")}</p>}
      <form onSubmit={onSubmit} noValidate>
        <fieldset disabled={isSubmitting} className="space-y-4">
          {productFields.map(({ name, label, ...inputProps }) => (
            <div key={name}>
              <label htmlFor={name}>{label}</label>
              <input {...inputProps} id={name} {...register(name, { valueAsNumber: inputProps.type === "number" })}
                aria-invalid={Boolean(errors[name])}
                aria-describedby={errors[name] ? `${name}-error` : undefined}
                className="mt-1 w-full rounded bg-zinc-700 px-3 py-2" />
              {errors[name] && <p id={`${name}-error`} className="text-red-300">{errors[name].message}</p>}
            </div>
          ))}
          <label className="block">
            Imagen del producto
            <img src={selection?.url ?? product?.image ?? uploadIcon} alt="Vista previa"
              className="mx-auto my-2 h-40 w-full object-contain" />
            <input type="file" accept={allowedImages.join(",")} onChange={selectImage}
              className="w-full rounded bg-zinc-700 p-2" />
          </label>
          <div className="flex justify-end gap-2">
            <Tooltip title="Cancelar" placement="bottom-end">
              <Link to="/products" aria-label="Cancelar" className="rounded bg-red-300 p-2 text-zinc-900 hover:bg-red-700 hover:text-white">
                <IoCloseSharp size={24} />
              </Link>
            </Tooltip>
            <Tooltip title={id ? "Actualizar" : "Agregar"} placement="bottom-end">
              <span>
                <button type="submit" aria-label={id ? "Actualizar producto" : "Agregar producto"}
                  className={`rounded p-2 disabled:opacity-50 ${id ? "bg-yellow-400 text-zinc-900 hover:bg-yellow-300" : "bg-green-700 hover:bg-green-600"}`}>
                  {id ? <IoBagCheck size={24} /> : <IoBagAdd size={24} />}
                </button>
              </span>
            </Tooltip>
          </div>
        </fieldset>
      </form>
    </section>
  );
}
