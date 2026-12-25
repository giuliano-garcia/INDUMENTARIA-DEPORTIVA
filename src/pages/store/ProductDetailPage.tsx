import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import PageShell from "../../components/PageShell/PageShell";
import ProductImage from "../../components/ProductImage/ProductImage";
import useCart from "../../hooks/useCart";
import { useProduct, useProducts } from "../../hooks/useProducts";
import type { Product } from "../../types/product";
import { formatPrice } from "../../utils/formatPrice";

function ProductTile({ product }: { product: Product }) {
  return (
    <Link
      className="group min-w-0"
      to={`/producto/${encodeURIComponent(product.id)}`}
    >
      <ProductImage alt={product.name} image={product.images[0]} />
      <h3 className="mt-3 text-xs font-medium text-stride-bone group-hover:text-stride-lime">
        {product.name}
      </h3>
      <p className="mt-1 text-xs text-stride-gray">{formatPrice(product.price)}</p>
    </Link>
  );
}

function ProductDetailPage() {
  const { productId } = useParams();
  const { product, isLoading, error } = useProduct(productId);
  const { products } = useProducts();
  const { addItem, quantityOf, error: cartError } = useCart();
  const [feedback, setFeedback] = useState<"added" | "error" | null>(null);
  const [selectedGalleryImage, setSelectedGalleryImage] = useState<{
    productId: string;
    index: number;
  } | null>(null);

  useEffect(() => {
    if (feedback === null) return;
    const timeoutId = window.setTimeout(() => setFeedback(null), 1800);
    return () => window.clearTimeout(timeoutId);
  }, [feedback]);

  if (isLoading) {
    return (
      <PageShell>
        <div className="mx-auto max-w-4xl px-6 py-24 text-center text-sm text-stride-gray">
          Cargando producto...
        </div>
      </PageShell>
    );
  }

  if (error) {
    return (
      <PageShell>
        <section className="mx-auto max-w-4xl px-6 py-24 text-center">
          <p className="text-sm text-red-200" role="alert">
            No se pudo cargar el producto: {error}
          </p>
          <Link
            className="mt-8 inline-flex text-sm text-stride-lime hover:text-stride-bone"
            to="/#tienda"
          >
            Volver a la tienda
          </Link>
        </section>
      </PageShell>
    );
  }

  if (!product) {
    return (
      <PageShell>
        <section className="mx-auto max-w-4xl px-6 py-24 text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-stride-lime">
            Producto no encontrado
          </p>
          <h1 className="mt-4 text-3xl font-semibold">
            No encontramos ese producto.
          </h1>
          <Link
            className="mt-8 inline-flex text-sm text-stride-lime hover:text-stride-bone"
            to="/#tienda"
          >
            Volver a la tienda
          </Link>
        </section>
      </PageShell>
    );
  }

  const selectedProduct = product;
  const quantityInCart = quantityOf(product.id);
  const soldOut = quantityInCart >= product.stock;
  const selectedImageIndex =
    selectedGalleryImage?.productId === product.id
      ? selectedGalleryImage.index
      : 0;
  const selectedImage =
    product.images[selectedImageIndex] ?? product.images[0];

  function handleAdd() {
    setFeedback(
      addItem(selectedProduct.id, 1, selectedProduct.stock) ? "added" : "error",
    );
  }

  return (
    <PageShell>
      <div className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 sm:py-12 lg:px-12">
        <nav
          aria-label="Migas de pan"
          className="mb-7 text-[10px] text-stride-muted"
        >
          <Link className="transition hover:text-stride-bone" to="/">
            Inicio
          </Link>
          <span className="mx-2">/</span>
          <Link className="transition hover:text-stride-bone" to="/#tienda">
            Tienda
          </Link>
          <span className="mx-2">/</span>
          <span className="text-stride-gray">{product.name}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <ProductImage
              alt={product.name}
              image={selectedImage}
              ratio="detail"
            />
            {product.images.length > 1 && (
              <div aria-label="Imágenes del producto" className="mt-3 flex gap-3">
                {product.images.map((image, index) => (
                  <button
                    aria-label={`Ver imagen ${index + 1} de ${product.name}`}
                    aria-pressed={index === selectedImageIndex}
                    className="w-16 border border-white/10 focus-visible:outline-2 focus-visible:outline-stride-lime"
                    key={image.url}
                    onClick={() =>
                      setSelectedGalleryImage({ productId: product.id, index })
                    }
                    type="button"
                  >
                    <ProductImage alt={image.alt} image={image} ratio="square" />
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="flex flex-col justify-center py-2 lg:py-10">
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-stride-lime">
              {product.category.name}
            </p>
            <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.06em] sm:text-4xl">
              {product.name}
            </h1>
            <div className="mt-4 flex items-baseline gap-3">
              <p className="text-2xl font-medium">{formatPrice(product.price)}</p>
              {product.originalPrice !== undefined &&
                product.originalPrice > product.price && (
                  <del className="text-sm text-stride-muted">
                    {formatPrice(product.originalPrice)}
                  </del>
                )}
            </div>
            <p className="mt-6 max-w-lg text-sm leading-7 text-stride-gray">
              {product.description}
            </p>
            <div className="mt-7 border-y border-white/10 py-4 text-xs text-stride-gray">
              <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-stride-lime" />
              {Math.max(0, product.stock - quantityInCart)} unidades disponibles
            </div>
            {feedback === "added" && (
              <p
                aria-live="polite"
                className="mt-4 text-xs text-stride-lime"
                role="status"
              >
                Agregado al carrito.
              </p>
            )}
            {feedback === "error" && (
              <p
                aria-live="polite"
                className="mt-4 text-xs text-red-200"
                role="alert"
              >
                {cartError ||
                  "No se pudo agregar el producto. Intentá nuevamente."}
              </p>
            )}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                className="inline-flex min-h-12 flex-1 items-center justify-center bg-stride-lime px-5 text-[10px] font-extrabold uppercase tracking-[0.15em] text-stride-black transition hover:bg-[#d5ff78] disabled:cursor-not-allowed disabled:opacity-50"
                disabled={soldOut}
                onClick={handleAdd}
                type="button"
              >
                {soldOut ? "Stock completo en tu carrito" : "Agregar al carrito"}
              </button>
              <Link
                className="inline-flex min-h-12 items-center justify-center border border-white/20 px-5 text-[10px] font-bold uppercase tracking-[0.14em] transition hover:border-stride-lime hover:text-stride-lime"
                to="/carrito"
              >
                Ver carrito ({quantityInCart})
              </Link>
            </div>
            <div className="mt-7 flex items-center gap-2 text-[10px] text-stride-muted">
              <span className="h-px w-8 bg-stride-lime" />
              Opciones de envío a confirmar según tu zona.
            </div>
          </div>
        </div>

        <section className="mt-20 border-t border-white/10 pt-10">
          <div className="mb-7 flex items-end justify-between">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-stride-lime">
                Seguí explorando
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.04em]">
                También te puede interesar.
              </h2>
            </div>
            <Link
              className="text-[9px] font-bold uppercase tracking-[0.15em] text-stride-gray hover:text-stride-lime"
              to="/#tienda"
            >
              Ver tienda
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {products
              .filter((entry) => entry.id !== product.id)
              .slice(0, 4)
              .map((entry) => (
                <ProductTile key={entry.id} product={entry} />
              ))}
          </div>
        </section>
      </div>
    </PageShell>
  );
}

export default ProductDetailPage;
