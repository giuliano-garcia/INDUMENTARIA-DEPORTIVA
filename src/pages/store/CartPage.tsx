import { Link } from "react-router-dom";
import PageShell from "../../components/PageShell/PageShell";
import ProductImage from "../../components/ProductImage/ProductImage";
import useCart from "../../hooks/useCart";
import { useProducts } from "../../hooks/useProducts";
import type { Product } from "../../types/product";
import { formatPrice } from "../../utils/formatPrice";

function UnavailableCartItems({
  items,
  onRemove,
}: {
  items: { productId: string; quantity: number }[];
  onRemove: (productId: string) => void;
}) {
  if (items.length === 0) return null;

  return (
    <div className="border-b border-white/10 py-4">
      <p className="text-xs text-stride-gray">
        Algunos artículos ya no están disponibles:
      </p>
      {items.map((item) => (
        <div
          className="mt-3 flex items-center justify-between gap-4 text-xs"
          key={item.productId}
        >
          <span className="truncate text-stride-muted">{item.productId}</span>
          <button
            className="shrink-0 text-[9px] uppercase tracking-[0.12em] text-stride-gray underline underline-offset-4 hover:text-stride-bone"
            onClick={() => onRemove(item.productId)}
            type="button"
          >
            Quitar
          </button>
        </div>
      ))}
    </div>
  );
}

function CartPage() {
  const { items, itemCount, error, removeItem, setQuantity } = useCart();
  const {
    products: catalog,
    isLoading: catalogLoading,
    error: catalogError,
  } = useProducts();
  const productsInCart = items
    .map((line) => ({
      ...line,
      product: catalog.find((entry) => entry.id === line.productId),
    }))
    .filter(
      (line): line is typeof line & { product: Product } =>
        line.product !== undefined,
    );
  const unavailableItems = items.filter(
    (line) => !catalog.some((product) => product.id === line.productId),
  );
  const subtotal = productsInCart.reduce(
    (total, line) => total + line.product.price * line.quantity,
    0,
  );

  if (catalogLoading) {
    return (
      <PageShell>
        <div className="mx-auto max-w-6xl px-6 py-28 text-center text-sm text-stride-gray">
          Cargando carrito...
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <section className="mx-auto min-h-[65vh] max-w-[1280px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="mb-9 flex items-end justify-between border-b border-white/10 pb-6">
          <div>
            <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.2em] text-stride-lime">
              Tu selección
            </p>
            <h1 className="text-3xl font-semibold tracking-[-0.055em] sm:text-4xl">
              Carrito
            </h1>
          </div>
          <span className="text-xs text-stride-gray">{itemCount} productos</span>
        </div>

        {error && (
          <p
            className="mb-6 border border-red-400/30 bg-red-400/5 px-4 py-3 text-xs text-red-200"
            role="alert"
          >
            {error}
          </p>
        )}
        {catalogError && (
          <p
            className="mb-6 border border-red-400/30 bg-red-400/5 px-4 py-3 text-xs text-red-200"
            role="alert"
          >
            No se pudieron cargar los productos del carrito: {catalogError}
          </p>
        )}

        {items.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-lg font-medium">Todavía no sumaste nada.</p>
            <p className="mt-2 text-sm text-stride-gray">
              Explorá la selección y encontrá tus próximos esenciales.
            </p>
            <Link
              className="mt-7 inline-flex min-h-11 items-center justify-center bg-stride-lime px-6 text-[9px] font-extrabold uppercase tracking-[0.15em] text-stride-black transition hover:bg-[#d5ff78]"
              to="/#tienda"
            >
              Volver a la tienda
            </Link>
          </div>
        ) : catalogError ? (
          <div className="border border-white/10 py-12 text-center">
            <p className="text-sm text-stride-gray">
              No podemos mostrar el carrito hasta recuperar el catálogo.
            </p>
            <Link
              className="mt-5 inline-flex text-xs font-semibold text-stride-lime underline underline-offset-4 hover:text-stride-bone"
              to="/#tienda"
            >
              Volver a la tienda
            </Link>
          </div>
        ) : productsInCart.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-sm text-stride-gray">
              Los productos guardados ya no están disponibles en el catálogo.
            </p>
            <UnavailableCartItems items={unavailableItems} onRemove={removeItem} />
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1fr_350px]">
            <div className="divide-y divide-white/10">
              {unavailableItems.length > 0 && (
                <UnavailableCartItems
                  items={unavailableItems}
                  onRemove={removeItem}
                />
              )}
              {productsInCart.map(({ product, quantity }) => (
                <article className="flex gap-4 py-5 sm:gap-6" key={product.id}>
                  <Link
                    aria-label={`Ver ${product.name}`}
                    className="w-24 shrink-0 overflow-hidden bg-stride-dark sm:w-32"
                    to={`/producto/${encodeURIComponent(product.id)}`}
                  >
                    <ProductImage alt={product.name} image={product.images[0]} />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div className="min-w-0">
                      <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-stride-lime">
                        {product.category.name}
                      </p>
                      <Link
                        className="mt-2 block text-sm font-semibold hover:text-stride-lime"
                        to={`/producto/${encodeURIComponent(product.id)}`}
                      >
                        {product.name}
                      </Link>
                      <p className="mt-2 text-xs text-stride-gray">
                        {formatPrice(product.price)}
                      </p>
                      <button
                        className="mt-3 text-[9px] uppercase tracking-[0.12em] text-stride-muted underline underline-offset-4 transition hover:text-stride-bone"
                        onClick={() => removeItem(product.id)}
                        type="button"
                      >
                        Quitar
                      </button>
                    </div>
                    <div className="flex items-center justify-between gap-5 sm:flex-col sm:items-end">
                      <div className="flex h-9 items-center border border-white/15">
                        <button
                          aria-label={`Quitar una unidad de ${product.name}`}
                          className="h-full w-9 text-sm text-stride-gray transition hover:text-stride-lime"
                          onClick={() =>
                            setQuantity(product.id, quantity - 1, product.stock)
                          }
                          type="button"
                        >
                          −
                        </button>
                        <span className="w-7 text-center text-xs">
                          {quantity}
                        </span>
                        <button
                          aria-label={`Agregar una unidad de ${product.name}`}
                          className="h-full w-9 text-sm text-stride-gray transition hover:text-stride-lime disabled:opacity-40"
                          disabled={quantity >= product.stock}
                          onClick={() =>
                            setQuantity(product.id, quantity + 1, product.stock)
                          }
                          type="button"
                        >
                          +
                        </button>
                      </div>
                      <p className="text-sm font-medium">
                        {formatPrice(product.price * quantity)}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <aside className="h-fit border border-white/10 bg-stride-dark/60 p-5 sm:p-6">
              <h2 className="text-sm font-semibold">Resumen de compra</h2>
              <div className="mt-5 space-y-3 border-b border-white/10 pb-5 text-xs">
                <div className="flex justify-between text-stride-gray">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-stride-gray">
                  <span>Envío</span>
                  <span>A confirmar</span>
                </div>
              </div>
              <div className="flex justify-between py-5 text-sm font-semibold">
                <span>Total parcial</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <p className="mb-4 text-[10px] leading-5 text-stride-gray">
                El costo de envío se confirma según tu destino.
              </p>
              <button
                className="min-h-12 w-full cursor-not-allowed bg-stride-lime/50 px-4 text-[9px] font-extrabold uppercase tracking-[0.15em] text-stride-black/70"
                disabled
                type="button"
              >
                Pago próximamente
              </button>
              <p className="mt-2 text-center text-[9px] leading-4 text-stride-muted">
                El pago online estará disponible próximamente.
              </p>
              <Link
                className="mt-4 block text-center text-[9px] font-semibold uppercase tracking-[0.14em] text-stride-gray transition hover:text-stride-lime"
                to="/#tienda"
              >
                Seguir explorando
              </Link>
            </aside>
          </div>
        )}
      </section>
    </PageShell>
  );
}

export default CartPage;
