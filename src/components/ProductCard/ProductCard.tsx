import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { formatPrice } from "../../utils/formatPrice";
import type { Product, ProductId } from "../../types/product";
import ProductImage from "../ProductImage/ProductImage";

interface ProductCardProps {
  product: Product;
  onAddToCart: (productId: ProductId, quantity?: number, stock?: number) => boolean;
  quantityInCart: number;
}

function ProductCard({
  product,
  onAddToCart,
  quantityInCart,
}: ProductCardProps) {
  const [feedback, setFeedback] = useState<"added" | "error" | null>(null);
  const soldOut = quantityInCart >= product.stock;

  useEffect(() => {
    if (feedback === null) return;
    const timeoutId = window.setTimeout(() => setFeedback(null), 1600);
    return () => window.clearTimeout(timeoutId);
  }, [feedback]);

  function handleAdd() {
    const added = onAddToCart(product.id, 1, product.stock);
    setFeedback(added ? "added" : "error");
  }

  return (
    <article className="group min-w-0">
      <Link
        aria-label={`Ver detalle de ${product.name}`}
        className="block overflow-hidden"
        to={`/producto/${encodeURIComponent(product.id)}`}
      >
        <ProductImage
          alt={product.name}
          className="transition-colors group-hover:bg-[#252a23]"
          image={product.images[0]}
        />
      </Link>
      <div className="pt-4">
        <p className="text-[9px] font-medium uppercase tracking-[0.14em] text-stride-muted">
          {product.category.name}
          {product.isNew && <span className="ml-2 text-stride-lime">Nuevo</span>}
        </p>
        <Link
          className="mt-1.5 block"
          to={`/producto/${encodeURIComponent(product.id)}`}
        >
          <h3 className="text-sm font-medium text-stride-bone transition group-hover:text-stride-lime sm:text-base">
            {product.name}
          </h3>
        </Link>
        <div className="mt-3 flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-baseline gap-2">
            <p className="text-sm font-medium text-stride-bone/90">
              {formatPrice(product.price)}
            </p>
            {product.originalPrice !== undefined &&
              product.originalPrice > product.price && (
                <del className="text-xs text-stride-muted">
                  {formatPrice(product.originalPrice)}
                </del>
              )}
          </div>
          <button
            aria-label={`Agregar ${product.name} al carrito`}
            className="min-h-9 border border-white/15 px-3 text-[9px] font-semibold uppercase tracking-[0.12em] text-stride-gray transition duration-200 hover:border-stride-lime hover:text-stride-lime active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
            disabled={soldOut}
            onClick={handleAdd}
            type="button"
          >
            {soldOut ? "Sin stock" : feedback === "added" ? "Agregado" : "Agregar"}
          </button>
        </div>
        {feedback && (
          <p
            aria-live="polite"
            className={`mt-2 text-[10px] ${
              feedback === "error" ? "text-red-200" : "text-stride-lime"
            }`}
            role="status"
          >
            {feedback === "added"
              ? `${product.name} agregado al carrito.`
              : "No se pudo guardar en el carrito. Revisá el almacenamiento e intentá otra vez."}
          </p>
        )}
      </div>
    </article>
  );
}

export default ProductCard;
