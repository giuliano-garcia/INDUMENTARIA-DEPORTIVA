import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { formatPrice } from "../../utils/formatPrice";
import type { Product, ProductId } from "../../types/product";
import ProductImage from "../ProductImage/ProductImage";

export const sportProducts: Product[] = [
  // NIKE
  {
    id: "nike-1",
    name: "Remera Nike Dri-FIT Hombre",
    description:
      "Tecnología Nike Dri-FIT para mantener la piel seca durante el entrenamiento.",
    price: 64999,
    originalPrice: 74999,
    images: [
      {
        url: "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/E46227s.jpg?im=Resize,width=750",
        alt: "Remera Nike Dri-FIT Hombre",
      },
    ],
    category: { id: "camisetas", name: "Camisetas deportivas" },
    brand: "Nike",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Negro"],
    stock: 18,
    isFeatured: true,
    isNew: true,
    isOnSale: true,
  },
  {
    id: "nike-2",
    name: "Remera Nike Sportswear Club",
    description:
      "Algodón suave de ajuste clásico con el logo Futura bordado en el pecho.",
    price: 59999,
    images: [
      {
        url: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/b91c4df8-4cd5-4852-85c5-db02cbb559fc/M+NSW+CLUB+TEE.png",
        alt: "Remera Nike Sportswear Club",
      },
    ],
    category: { id: "camisetas", name: "Camisetas deportivas" },
    brand: "Nike",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Blanco"],
    stock: 22,
    isFeatured: false,
    isNew: false,
    isOnSale: false,
  },
  {
    id: "nike-3",
    name: "Remera Nike Running Swoosh",
    description:
      "Liviana y respirable, diseñada para salidas de running y gimnasio.",
    price: 69999,
    images: [
      {
        url: "https://celadasa.vtexassets.com/arquivos/ids/734779/IH4238-014-1.jpg.jpg?v=639205236529770000",
        alt: "Remera Nike Running Swoosh",
      },
    ],
    category: { id: "camisetas", name: "Camisetas deportivas" },
    brand: "Nike",
    sizes: ["S", "M", "L"],
    colors: ["Gris"],
    stock: 15,
    isFeatured: true,
    isNew: true,
    isOnSale: false,
  },
  {
    id: "nike-4",
    name: "Conjunto Nike Windrunner Hombre",
    description:
      "Tejido de punto de poliéster con panel clásico en V, cierre bidireccional y bolsillos laterales.",
    price: 199999,
    originalPrice: 229999,
    images: [
      {
        url: "https://cdn.shopify.com/s/files/1/0644/5577/0352/files/SUBSCRIPTION_207.jpg?v=1771887971",
        alt: "Conjunto Nike Windrunner Hombre",
      },
    ],
    category: { id: "conjuntos", name: "Conjuntos deportivos" },
    brand: "Nike",
    sizes: ["M", "L", "XL"],
    colors: ["Negro", "Azul"],
    stock: 8,
    isFeatured: true,
    isNew: false,
    isOnSale: true,
  },

  // ADIDAS
  {
    id: "adidas-1",
    name: "Remera Adidas Adi365 Climacool Mujer",
    description:
      "Diseño de entrenamiento con tecnología Climacool para mayor ventilación.",
    price: 69999,
    images: [
      {
        url: "https://assets.adidas.com/images/w_500,f_auto,q_auto/d559241856924146a8f350a264cba655_9366/REMERA_GRAPHIC_CLIMACOOL_ANIMAL_TRAINING_Gris_KQ9879_000_plp_model.jpg",
        alt: "Remera Adidas Adi365 Climacool Mujer",
      },
    ],
    category: { id: "camisetas", name: "Camisetas deportivas" },
    brand: "Adidas",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Gris"],
    stock: 14,
    isFeatured: false,
    isNew: true,
    isOnSale: false,
  },
  {
    id: "adidas-2",
    name: "Remera Adidas Essentials Logo Grande",
    description:
      "Corte cómodo para uso diario o pre/post entrenamiento con logo frontal clásico.",
    price: 55000,
    images: [
      {
        url: "https://assets.adidas.com/images/w_500,f_auto,q_auto/067d9319c55d460d884c16f735cf9515_faec/Remera_Essentials_Logo_Grande_Blanco_JE8943_db01_laydown.tiff.jpg",
        alt: "Remera Adidas Essentials Logo Grande",
      },
    ],
    category: { id: "camisetas", name: "Camisetas deportivas" },
    brand: "Adidas",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Blanco"],
    stock: 25,
    isFeatured: false,
    isNew: false,
    isOnSale: false,
  },
  {
    id: "adidas-3",
    name: "Conjunto Adidas Sportswear Basic 3 Tiras",
    description:
      "Tejido de punto suave fabricado con materiales 100% reciclados y cintura elástica con cordón.",
    price: 139999,
    originalPrice: 159999,
    images: [
      {
        url: "https://production.cdn.vaypol.com/variants/7kozopxaomuon4w8m7yg72glg3qu/b705b1e3c6fbc9dd90919abc47ece3cfcd5d3ee0634923198c4a45ce52e2fb40",
        alt: "Conjunto Adidas Sportswear Basic 3 Tiras",
      },
    ],
    category: { id: "conjuntos", name: "Conjuntos deportivos" },
    brand: "Adidas",
    sizes: ["S", "M", "L"],
    colors: ["Negro"],
    stock: 11,
    isFeatured: true,
    isNew: false,
    isOnSale: true,
  },
  {
    id: "adidas-4",
    name: "Conjunto Adidas Stadium 3 Franjas",
    description:
      "Campera y pantalón combinables de estilo athleisure con las clásicas 3 tiras.",
    price: 149999,
    images: [
      {
        url: "https://production.cdn.vaypol.com/variants/obhm805kn5368jrug96vbl0m84km/b705b1e3c6fbc9dd90919abc47ece3cfcd5d3ee0634923198c4a45ce52e2fb40",
        alt: "Conjunto Adidas Stadium 3 Franjas",
      },
    ],
    category: { id: "conjuntos", name: "Conjuntos deportivos" },
    brand: "Adidas",
    sizes: ["M", "L", "XL"],
    colors: ["Negro"],
    stock: 9,
    isFeatured: false,
    isNew: true,
    isOnSale: false,
  },

  // PUMA
  {
    id: "puma-1",
    name: "Remera Puma Class",
    description:
      "Estilo urbano-deportivo de corte relajado con detalles distintivos de la marca.",
    price: 84999,
    images: [
      {
        url: "https://images.puma.com/image/upload/f_auto,q_auto,w_600,b_rgb:FAFAFA/global/692226/01/mod01/fnd/ARG/fmt/png",
        alt: "Remera Puma Class",
      },
    ],
    category: { id: "camisetas", name: "Camisetas deportivas" },
    brand: "Puma",
    sizes: ["S", "M", "L"],
    colors: ["Negro"],
    stock: 16,
    isFeatured: false,
    isNew: false,
    isOnSale: false,
  },
  {
    id: "puma-2",
    name: "Remera Entrenamiento Puma PWRMODE",
    description:
      "Prenda técnica pensada para sesiones de training de alta intensidad.",
    price: 66499,
    images: [
      {
        url: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_2000,h_2000/global/528540/01/mod01/fnd/EEA/fmt/png/PWRMODE-Training-Tee-Men",
        alt: "Remera Entrenamiento Puma PWRMODE",
      },
    ],
    category: { id: "camisetas", name: "Camisetas deportivas" },
    brand: "Puma",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Rojo", "Negro"],
    stock: 20,
    isFeatured: false,
    isNew: true,
    isOnSale: false,
  },
  {
    id: "puma-3",
    name: "Conjunto Puma individualRISE Hombre",
    description:
      "Corte semi-ajustado en tricot con campera con paneles en mangas y logo PUMA Cat.",
    price: 97999,
    originalPrice: 112000,
    images: [
      {
        url: "https://coppelar.vtexassets.com/arquivos/ids/2002134/1R9223410F20240405155426.png?v=638479405005200000",
        alt: "Conjunto Puma individualRISE Hombre",
      },
    ],
    category: { id: "conjuntos", name: "Conjuntos deportivos" },
    brand: "Puma",
    sizes: ["M", "L", "XL"],
    colors: ["Azul", "Negro"],
    stock: 10,
    isFeatured: true,
    isNew: false,
    isOnSale: true,
  },
  {
    id: "puma-4",
    name: "Conjunto Puma teamRISE Hombre",
    description:
      "Tecnología DryCell que absorbe la humedad, bolsillos laterales y botamangas con cierre.",
    price: 87725,
    images: [
      {
        url: "https://images.puma.net/images/658653/06/mod01/fnd/ARG/w/2000/h/2000/",
        alt: "Conjunto Puma teamRISE Hombre",
      },
    ],
    category: { id: "conjuntos", name: "Conjuntos deportivos" },
    brand: "Puma",
    sizes: ["S", "M", "L"],
    colors: ["Negro"],
    stock: 12,
    isFeatured: false,
    isNew: false,
    isOnSale: false,
  },

  // REEBOK
  {
    id: "reebok-1",
    name: "Remera Reebok Identity Big Logo Hombre",
    description:
      "Algodón suave con gran logotipo Vector en el frente para entrenar o uso diario.",
    price: 39999,
    images: [
      {
        url: "https://www.localesbambaci.com.ar/cdn/shop/files/100216166_03.jpg?v=1741181264",
        alt: "Remera Reebok Identity Big Logo Hombre",
      },
    ],
    category: { id: "camisetas", name: "Camisetas deportivas" },
    brand: "Reebok",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Negro"],
    stock: 15,
    isFeatured: false,
    isNew: true,
    isOnSale: false,
  },
  {
    id: "reebok-2",
    name: "Remera Reebok No Matter The Test Hombre",
    description:
      "Confeccionada con Better Cotton y corte recto que brinda libertad de movimiento.",
    price: 30099,
    originalPrice: 45999,
    images: [
      {
        url: "https://redsport.vtexassets.com/arquivos/ids/1221044-800-auto?v=639034721155300000&width=800&height=auto&aspect=true",
        alt: "Remera Reebok No Matter The Test Hombre",
      },
    ],
    category: { id: "camisetas", name: "Camisetas deportivas" },
    brand: "Reebok",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Naranja", "Negro"],
    stock: 18,
    isFeatured: false,
    isNew: false,
    isOnSale: true,
  },
  {
    id: "reebok-3",
    name: "Conjunto Reebok Razor Piping Hombre",
    description:
      "Tejido liviano y resistente con campera de cuello alto, cierre completo y piping en mangas.",
    price: 175899,
    images: [
      {
        url: "https://reebok.com.ar/cdn/shop/files/RBK2100239827-1.jpg?v=1773237274",
        alt: "Conjunto Reebok Razor Piping Hombre",
      },
    ],
    category: { id: "conjuntos", name: "Conjuntos deportivos" },
    brand: "Reebok",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Negro", "Blanco"],
    stock: 9,
    isFeatured: true,
    isNew: true,
    isOnSale: false,
  },
  {
    id: "reebok-4",
    name: "Conjunto Reebok Claxon Hombre",
    description:
      "Campera con cuello alto y bolsillos laterales junto a pantalón con cintura elástica.",
    price: 169999,
    images: [
      {
        url: "https://newsport.vtexassets.com/arquivos/ids/21047486-800-auto?v=639106677715070000&width=800&height=auto&aspect=true",
        alt: "Conjunto Reebok Claxon Hombre",
      },
    ],
    category: { id: "conjuntos", name: "Conjuntos deportivos" },
    brand: "Reebok",
    sizes: ["M", "L", "XL"],
    colors: ["Azul"],
    stock: 11,
    isFeatured: false,
    isNew: false,
    isOnSale: false,
  },
];

interface ProductCardProps {
  product: Product;
  onAddToCart: (
    productId: ProductId,
    quantity?: number,
    stock?: number
  ) => boolean;
  quantityInCart: number;
}

function ProductCard({
  product,
  onAddToCart,
  quantityInCart,
}: ProductCardProps) {
  const [feedback, setFeedback] = useState<"added" | "error" | null>(null);
  const soldOut = quantityInCart >= product.stock;
  const primaryImage = product.images[0];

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
    <article className="group flex h-full min-w-0 flex-col">
      <Link
        aria-label={`Ver detalle de ${product.name}`}
        className="block shrink-0 overflow-hidden"
        to={`/producto/${encodeURIComponent(product.id)}`}
      >
        <ProductImage
          alt={primaryImage?.alt ?? product.name}
          className="transition-colors group-hover:bg-[#252a23]"
          image={primaryImage}
        />
      </Link>

      <div className="flex flex-1 flex-col pt-4">
        <p className="text-[9px] font-medium uppercase tracking-[0.14em] text-stride-muted">
          {product.category.name}
          {product.isNew && (
            <span className="ml-2 text-stride-lime">Nuevo</span>
          )}
        </p>

        <Link
          className="mt-1.5 block"
          to={`/producto/${encodeURIComponent(product.id)}`}
        >
          <h3 className="text-sm font-medium text-stride-bone transition group-hover:text-stride-lime sm:text-base">
            {product.name}
          </h3>
        </Link>

        {/* mt-auto empuja el precio y el botón siempre al fondo de la tarjeta */}
        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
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
            className="min-h-9 shrink-0 border border-white/15 px-3 text-[9px] font-semibold uppercase tracking-[0.12em] text-stride-gray transition duration-200 hover:border-stride-lime hover:text-stride-lime active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
            disabled={soldOut}
            onClick={handleAdd}
            type="button"
          >
            {soldOut
              ? "Sin stock"
              : feedback === "added"
                ? "Agregado"
                : "Agregar"}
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