import { useMemo, useState } from "react";
import Footer  from "../../components/Footer/Footer";
import ProductCard from "../../components/ProductCard/ProductCard";
import SearchBar from "../../components/SearchBar/SearchBar";

import { products } from "../../service/products";

function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Todas");

  const categories = [
    "Camisetas deportivas",
    "Conjuntos deportivos",
    "Diseños digitales",
    "Molderías",
  ];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "Todas" || product.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  return (
    <main className="min-h-screen bg-gray-50">

      <section className="bg-gray-900 px-6 py-20 text-center text-white">
        <p className="mb-3 font-semibold uppercase tracking-widest text-blue-400">
          SPORT ECOMMERCE
        </p>

        <h1 className="text-4xl font-extrabold md:text-6xl">
          Tu pasión, tu estilo, tu deporte.
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-gray-300">
          Encontrá indumentaria deportiva, diseños digitales
          y molderías en un solo lugar.
        </p>

        <a
          href="#catalogo"
          className="mt-8 inline-block rounded-lg bg-blue-600 px-7 py-3 font-semibold hover:bg-blue-700"
        >
          Explorar catálogo
        </a>
      </section>

      <section
        id="catalogo"
        className="mx-auto max-w-7xl px-6 py-16"
      >
        <h2 className="mb-3 text-3xl font-bold text-gray-900">
          Nuestro catálogo
        </h2>

        <p className="mb-8 text-gray-600">
          Encontrá los productos que estás buscando.
        </p>

        <SearchBar
          search={search}
          onSearchChange={setSearch}
          category={category}
          onCategoryChange={setCategory}
          categories={categories}
        />

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))
          ) : (
            <p className="col-span-full py-10 text-center text-gray-500">
              No se encontraron productos.
            </p>
          )}

        </div>
      </section>
      <Footer/>

    </main>
  );
}

export default Home;