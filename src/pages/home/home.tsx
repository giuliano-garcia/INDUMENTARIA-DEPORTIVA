import { useState, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Footer from "../../components/Footer/Footer";
import Navbar from "../../components/Navbar/Navbar";
import ProductCard from "../../components/ProductCard/ProductCard";
import SearchBar from "../../components/SearchBar/SearchBar";
import useCart from "../../hooks/useCart";
import { useCategories } from "../../hooks/useCategories";
import { useProducts } from "../../hooks/useProducts";
import {
  categoryHighlights,
  collectionImage,
  heroImage,
} from "../../data/homeContent";

const benefits = [
  {
    eyebrow: "01 / ENTREGA",
    title: "Envíos a todo el país",
    description: "Opciones de envío para acompañarte en cada movimiento.",
    icon: "delivery",
  },
  {
    eyebrow: "02 / COMPRA",
    title: "Pagá como te quede cómodo",
    description: "Precios claros y compra simple, sin vueltas.",
    icon: "payment",
  },
  {
    eyebrow: "03 / MATERIALES",
    title: "Calidad que acompaña",
    description: "Prendas elegidas para moverte todos los días.",
    icon: "quality",
  },
];

function BenefitIcon({ name }: { name: string }) {
  const iconPaths: Record<string, ReactNode> = {
    delivery: (
      <>
        <path d="M3 7h11v10H3zM14 10h4l3 3v4h-7z" />
        <circle cx="7.5" cy="18" r="1.5" />
        <circle cx="17.5" cy="18" r="1.5" />
      </>
    ),
    payment: (
      <>
        <rect height="14" rx="2" width="19" x="2.5" y="5" />
        <path d="M3 10h18M7 15h4" />
      </>
    ),
    quality: (
      <>
        <path d="m12 3 2.8 1.8 3.3.4.4 3.3L20.5 12l-2 2.8-.4 3.3-3.3.4L12 20.5l-2.8-2-3.3-.4-.4-3.3L3.5 12l2-2.8.4-3.3 3.3-.4L12 3Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className="h-6 w-6 text-stride-lime"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.4"
      viewBox="0 0 24 24"
    >
      {iconPaths[name]}
    </svg>
  );
}

function Home() {
  const [category, setCategory] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("q") ?? "";
  const { addItem, quantityOf } = useCart();
  const { categories, error: categoriesError } = useCategories();
  const {
    products: filteredProducts,
    isLoading: productsLoading,
    error: productsError,
  } = useProducts({ category: category || undefined, search: search || undefined });
  const {
    products: offerProducts,
    isLoading: offersLoading,
    error: offersError,
  } = useProducts({ onSale: true });

  return (
    <main className="min-h-screen overflow-hidden bg-stride-black text-stride-bone">
      <div className="flex h-8 items-center justify-center bg-stride-lime px-4 text-center text-[8px] font-bold uppercase tracking-[0.2em] text-stride-black sm:text-[9px]">
        STEPS® / Indumentaria para moverte más allá
      </div>
      <Navbar />

      <section
        aria-labelledby="hero-title"
        className="relative flex min-h-[620px] scroll-mt-20 items-end overflow-hidden bg-cover bg-[center_45%] sm:min-h-[690px] lg:min-h-[calc(100svh-104px)] lg:items-center"
        style={{
          backgroundImage: `url('${heroImage}')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-stride-black/90 via-stride-black/55 to-stride-black/15" />
        <div className="relative mx-auto w-full max-w-[1440px] px-6 pb-16 pt-28 sm:px-10 sm:pb-20 lg:px-14 lg:py-24">
          <div className="max-w-[740px]">
            <p className="mb-5 flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.28em] text-stride-lime sm:text-[10px]">
              <span className="h-px w-8 bg-stride-lime" />
              La nueva energía del movimiento
            </p>
            <h1
              className="max-w-[11ch] text-[clamp(3.4rem,9vw,7.8rem)] font-extrabold leading-[0.86] tracking-[-0.075em] text-stride-bone"
              id="hero-title"
            >
              MÁS ALLÁ
              <br />
              DE TUS
              <br />
              LÍMITES<span className="text-stride-lime">.</span>
            </h1>
            <p className="mt-7 max-w-[390px] text-sm leading-6 text-stride-bone/75 sm:text-base">
              No se trata de llegar. Se trata de todo lo que sos capaz de
              atravesar en el camino.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                className="group inline-flex min-h-12 items-center justify-center gap-3 bg-stride-lime px-5 text-[9px] font-extrabold tracking-[0.15em] text-stride-black transition hover:bg-[#d5ff78] active:scale-[0.98] sm:px-6"
                href="#tienda"
              >
                EXPLORAR COLECCIÓN
                <svg
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.7"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </a>
              <a
                className="inline-flex min-h-12 items-center justify-center border border-stride-bone/35 px-5 text-[9px] font-bold tracking-[0.15em] text-stride-bone transition hover:border-stride-bone hover:bg-stride-bone/10 sm:px-6"
                href="#novedades"
              >
                VER NOVEDADES
              </a>
            </div>
          </div>
        </div>
        <span className="absolute bottom-8 right-7 hidden text-[9px] font-semibold uppercase tracking-[0.22em] text-stride-bone/60 [writing-mode:vertical-rl] lg:block">
          STEPS / A CADA PASO, CON VOS
        </span>
      </section>

      <section
        aria-labelledby="categories-title"
        className="mx-auto max-w-[1440px] scroll-mt-20 px-6 py-20 sm:px-10 sm:py-24 lg:px-14 lg:py-28"
        id="categorias"
      >
        <div className="mb-8 flex items-end justify-between gap-6 sm:mb-10">
          <div>
            <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.23em] text-stride-lime">
              Encontrá tu ritmo
            </p>
            <h2
              className="text-3xl font-semibold tracking-[-0.055em] sm:text-4xl"
              id="categories-title"
            >
              Categorías destacadas
            </h2>
          </div>
          <a
            className="hidden items-center gap-2 pb-1 text-[9px] font-bold uppercase tracking-[0.14em] text-stride-gray transition hover:text-stride-lime sm:inline-flex"
            href="#tienda"
          >
            Ver tienda <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="grid gap-3 sm:auto-rows-[230px] sm:grid-cols-12 sm:gap-4">
          {categoryHighlights.map((item, index) => (
            <a
              className={`group relative block min-h-[330px] overflow-hidden bg-stride-dark ${
                index === 0
                  ? "sm:col-span-7 sm:row-span-2 sm:min-h-[476px]"
                  : "sm:col-span-5 sm:min-h-[230px]"
              }`}
              href={
                item.name === "MUJER" || item.name === "ACCESORIOS"
                  ? "/pages/error404"
                  : "#tienda"
              }
              key={item.name}
            >
              <img
                alt=""
                className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                loading="lazy"
                src={item.image}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stride-black/85 via-stride-black/10 to-stride-black/10 transition group-hover:from-stride-black/90" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 sm:p-6">
                <div>
                  <p className="mb-2 text-[8px] font-bold uppercase tracking-[0.2em] text-stride-lime">
                    0{index + 1} / Colección
                  </p>
                  <h3 className="text-2xl font-bold tracking-[-0.04em] sm:text-3xl">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-[11px] text-stride-bone/65">
                    {item.note}
                  </p>
                </div>
                <span className="mb-1 inline-flex h-10 w-10 items-center justify-center border border-stride-bone/40 text-stride-bone transition group-hover:border-stride-lime group-hover:bg-stride-lime group-hover:text-stride-black">
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.6"
                    viewBox="0 0 24 24"
                  >
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="store-title"
        className="scroll-mt-20 bg-stride-dark/60 py-20 sm:py-24 lg:py-28"
        id="tienda"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="mb-8 flex flex-col justify-between gap-6 sm:mb-10 lg:flex-row lg:items-end">
            <div>
              <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.23em] text-stride-lime">
                Selección STEPS®
              </p>
              <h2
                className="text-3xl font-semibold tracking-[-0.055em] sm:text-4xl"
                id="store-title"
              >
                Elegidos para moverse.
              </h2>
              <p className="mt-3 max-w-md text-xs leading-5 text-stride-gray">
                Piezas esenciales para entrenar, salir y todo lo que pasa entre
                medio.
              </p>
            </div>
            <Link
              className="hidden items-center gap-2 pb-1 text-[9px] font-bold uppercase tracking-[0.14em] text-stride-gray transition hover:text-stride-lime lg:inline-flex"
              to="/#tienda"
            >
              Explorar tienda <span aria-hidden="true">→</span>
            </Link>
          </div>

          <SearchBar
            category={category}
            categories={categories}
            onCategoryChange={setCategory}
            onSearchChange={(value) => {
              const nextParams = new URLSearchParams(searchParams);
              if (value) {
                nextParams.set("q", value);
              } else {
                nextParams.delete("q");
              }
              setSearchParams(nextParams, { replace: true });
            }}
            search={search}
          />

          {categoriesError && (
            <p className="mt-4 text-xs text-red-200" role="alert">
              No se pudieron cargar las categorías: {categoriesError}
            </p>
          )}

          {productsLoading ? (
            <p className="mt-8 border border-white/10 py-12 text-center text-sm text-stride-gray">
              Cargando productos...
            </p>
          ) : productsError ? (
            <p className="mt-8 border border-red-300/20 py-12 text-center text-sm text-red-200" role="alert">
              No se pudieron cargar los productos: {productsError}
            </p>
          ) : filteredProducts.length > 0 ? (
            <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-9 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-12 lg:grid-cols-4 lg:gap-x-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  onAddToCart={addItem}
                  product={product}
                  quantityInCart={quantityOf(product.id)}
                />
              ))}
            </div>
          ) : (
            <p className="mt-8 border border-white/10 py-12 text-center text-sm text-stride-gray">
              No hay productos que coincidan con esos filtros.
            </p>
          )}
        </div>
      </section>

      <section
        aria-labelledby="new-collection-title"
        className="relative isolate min-h-[530px] scroll-mt-20 overflow-hidden bg-cover bg-[center_40%] sm:min-h-[620px]"
        id="novedades"
        style={{
          backgroundImage: `url('${collectionImage}')`,
        }}
      >
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-stride-black/90 via-stride-black/50 to-stride-black/10" />
        <div className="mx-auto flex min-h-[530px] max-w-[1440px] items-center px-6 py-20 sm:min-h-[620px] sm:px-10 lg:px-14">
          <div className="max-w-xl">
            <p className="mb-4 text-[9px] font-bold uppercase tracking-[0.24em] text-stride-lime">
              Lanzamiento 01 / En movimiento
            </p>
            <h2
              className="text-4xl font-bold leading-[0.96] tracking-[-0.065em] sm:text-6xl"
              id="new-collection-title"
            >
              NUEVA
              <br />
              TEMPORADA.
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-6 text-stride-bone/75">
              Una nueva forma de sentirte en movimiento. Encontrá tus próximos
              esenciales.
            </p>
            <a
              className="group mt-7 inline-flex items-center gap-3 border-b border-stride-lime pb-2 text-[9px] font-bold uppercase tracking-[0.16em] text-stride-bone transition hover:text-stride-lime"
              href="#tienda"
            >
              Descubrir colección
              <svg
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.6"
                viewBox="0 0 24 24"
              >
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>
        <span className="absolute bottom-6 right-7 text-[8px] font-semibold uppercase tracking-[0.2em] text-stride-bone/55">
          STEPS / 2026
        </span>
      </section>

      <section
        aria-labelledby="offers-title"
        className="mx-auto max-w-[1440px] scroll-mt-20 px-6 py-14 sm:px-10 sm:py-20 lg:px-14"
        id="ofertas"
      >
        <div className="relative overflow-hidden border border-stride-lime/25 bg-stride-dark px-6 py-9 sm:px-10 sm:py-12 lg:px-14">
          <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-center">
            <div>
              <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.23em] text-stride-lime">
                Selección con precio especial
              </p>
              <h2
                className="text-2xl font-semibold tracking-[-0.05em] sm:text-3xl"
                id="offers-title"
              >
                Ofertas STEPS
              </h2>
              <p className="mt-2 text-xs text-stride-gray">
                Prendas seleccionadas con precio especial.
              </p>
            </div>
            <a
              className="inline-flex min-h-11 w-fit items-center gap-3 border border-stride-bone/25 px-5 text-[9px] font-semibold uppercase tracking-[0.15em] text-stride-bone transition hover:border-stride-lime hover:text-stride-lime active:scale-[0.98]"
              href="#tienda"
            >
              Explorar tienda <span aria-hidden="true">→</span>
            </a>
          </div>
          {offersLoading ? (
            <p className="mt-7 border-t border-white/10 pt-5 text-xs text-stride-gray">
              Buscando ofertas...
            </p>
          ) : offersError ? (
            <p className="mt-7 border-t border-red-300/20 pt-5 text-xs text-red-200" role="alert">
              No se pudieron cargar las ofertas: {offersError}
            </p>
          ) : offerProducts.length > 0 ? (
            <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-9 border-t border-white/10 pt-7 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6">
              {offerProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  onAddToCart={addItem}
                  product={product}
                  quantityInCart={quantityOf(product.id)}
                />
              ))}
            </div>
          ) : (
            <p className="mt-7 border-t border-white/10 pt-5 text-xs text-stride-gray">
              No hay ofertas activas por el momento.
            </p>
          )}
        </div>
      </section>

      <section className="border-y border-white/[0.08] bg-stride-dark/35">
        <div className="mx-auto grid max-w-[1440px] divide-y divide-white/[0.08] px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-10 lg:px-14">
          {benefits.map((benefit) => (
            <article
              className="flex gap-4 py-7 sm:px-5 sm:py-9 lg:px-8"
              key={benefit.eyebrow}
            >
              <div className="mt-0.5 shrink-0">
                <BenefitIcon name={benefit.icon} />
              </div>
              <div>
                <p className="text-[8px] font-bold uppercase tracking-[0.18em] text-stride-muted">
                  {benefit.eyebrow}
                </p>
                <h3 className="mt-2 text-sm font-semibold text-stride-bone">
                  {benefit.title}
                </h3>
                <p className="mt-1 text-[11px] leading-5 text-stride-gray">
                  {benefit.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Home;