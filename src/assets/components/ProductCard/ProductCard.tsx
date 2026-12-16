import { Link } from "react-router-dom";

export interface Currency {
  id: string;
  format: string;
}

export interface Product {
  id: number;
  title: string;
  description: string;
  style: string;
  img: string;
  sizeList: string[];
  price: number;
  currency: Currency;
  installments: number;
  isFreeShipping: boolean;
}

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-800 bg-slate-900 p-4 shadow-md">
      <div>
        <img
          src={product.img}
          alt={product.title}
          className="mb-4 h-56 w-full rounded-lg object-cover"
        />
        <span className="text-xs font-semibold uppercase tracking-wider text-sky-400">
          {product.style}
        </span>
        <h2 className="mt-1 text-lg font-semibold text-white">
          {product.title}
        </h2>
        <p className="mt-1 text-sm text-slate-400">{product.description}</p>
        <p className="mt-2 text-xs text-slate-400">
          Talles: {product.sizeList?.join(", ") || "A consultar"}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-3">
        <div>
          <p className="text-base font-bold text-white">
            {product.currency?.format ?? "$"} {Number(product.price ?? 0).toFixed(2)}
          </p>
          {product.installments > 1 && (
            <p className="text-xs text-slate-400">
              Hasta {product.installments} cuotas
            </p>
          )}
        </div>

        <Link
          to={`/producto/${product.id}`}
          className="rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-slate-950 transition hover:bg-slate-200"
        >
          Ver detalle
        </Link>
      </div>
    </article>
  );
}