import type { Product } from "../../types/product";

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  const formattedPrice = new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(product.price);

  return (
    <article className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

      <img
        src={product.image}
        alt={product.name}
        className="h-64 w-full object-cover"
      />

      <div className="p-4">
        <p className="text-xs font-semibold uppercase text-blue-700">
          {product.category}
        </p>

        <h3 className="mt-2 text-lg font-bold text-gray-900">
          {product.name}
        </h3>

        <p className="mt-2 text-xl font-bold text-gray-900">
          {formattedPrice}
        </p>

        <p className="mt-2 text-sm text-gray-500">
          Stock disponible: {product.stock}
        </p>
      </div>

    </article>
  );
}

export default ProductCard;