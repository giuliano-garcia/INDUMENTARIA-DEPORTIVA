import { useEffect, useState } from "react";
import { BrowserRouter, Link, Route, Routes, useParams } from "react-router-dom";
import { ProductCard, type Product } from "./assets/components/ProductCard/ProductCard";
import { useProducts } from "./hooks/useProducts";
import { getProductById } from "./services/ecommerceApi";

function CatalogoPage() {
  const [styleInput, setStyleInput] = useState("");
  const [activeStyle, setActiveStyle] = useState("");
  const { products, loading, error } = useProducts(activeStyle);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setActiveStyle(styleInput);
  };

  const handleReset = () => {
    setStyleInput("");
    setActiveStyle("");
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white">
              Mi Ecommerce Deportivo
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Catálogo conectado a devsapihub.com/api-ecommerce
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-wrap gap-2">
            <input
              type="text"
              value={styleInput}
              onChange={(e) => setStyleInput(e.target.value)}
              placeholder="Filtrar por estilo (ej. Adidas)"
              className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white placeholder-slate-400 focus:border-slate-500 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
            >
              Buscar
            </button>
            {activeStyle && (
              <button
                type="button"
                onClick={handleReset}
                className="rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-300 transition hover:bg-slate-800"
              >
                Limpiar
              </button>
            )}
          </form>
        </div>

        {loading && <p className="text-slate-400">Cargando catálogo...</p>}
        {error && <p className="text-rose-400">{error}</p>}

        {!loading && !error && products.length === 0 && (
          <p className="text-slate-400">No hay productos para ese filtro.</p>
        )}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </div>
    </main>
  );
}

function DetalleProductoPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;

    setLoading(true);
    setError(null);

    getProductById(id)
      .then((data) => {
        if (!cancelled) setProduct(data);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "No se pudo cargar el producto"
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950 p-8 text-slate-300">
        Cargando producto...
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="min-h-screen bg-slate-950 p-8 text-rose-400">
        {error ?? "Producto no encontrado"}
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-4xl px-4 py-8">
        <Link
          to="/"
          className="text-sm text-sky-400 underline hover:text-sky-300"
        >
          ← Volver al catálogo
        </Link>

        <div className="mt-6 grid gap-8 rounded-xl border border-slate-800 bg-slate-900 p-6 md:grid-cols-2">
          <img
            src={product.img}
            alt={product.title}
            className="h-80 w-full rounded-lg object-cover"
          />
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-sky-400">
              {product.style}
            </span>
            <h1 className="mt-1 text-2xl font-bold text-white">
              {product.title}
            </h1>
            <p className="mt-3 text-slate-300">{product.description}</p>
            <p className="mt-4 text-2xl font-bold text-white">
              {product.currency?.format ?? "$"} {Number(product.price ?? 0).toFixed(2)}
            </p>
            <p className="mt-2 text-sm text-slate-400">
              Talles disponibles: {product.sizeList?.join(", ") || "A consultar"}
            </p>
            {product.isFreeShipping && (
              <p className="mt-3 text-sm font-medium text-emerald-400">
                Envío gratis
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CatalogoPage />} />
        <Route path="/producto/:id" element={<DetalleProductoPage />} />
      </Routes>
    </BrowserRouter>
  );
}