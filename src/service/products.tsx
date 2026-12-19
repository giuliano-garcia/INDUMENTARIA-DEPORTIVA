import type { Product } from "../types/product";

export const products: Product[] = [
  {
    id: 1,
    name: "Camiseta deportiva negra",
    price: 25000,
    category: "Camisetas deportivas",
    image: "https://placehold.co/600x700?text=Camiseta",
    description: "Camiseta deportiva de excelente calidad.",
    stock: 20,
  },
  {
    id: 2,
    name: "Conjunto deportivo",
    price: 45000,
    category: "Conjuntos deportivos",
    image: "https://placehold.co/600x700?text=Conjunto",
    description: "Conjunto deportivo cómodo y moderno.",
    stock: 15,
  },
  {
    id: 3,
    name: "Diseño de camiseta",
    price: 12000,
    category: "Diseños digitales",
    image: "https://placehold.co/600x700?text=Diseno",
    description: "Diseño digital para indumentaria deportiva.",
    stock: 10,
  },
  {
    id: 4,
    name: "Moldería deportiva",
    price: 18000,
    category: "Molderías",
    image: "https://placehold.co/600x700?text=Molderia",
    description: "Moldería para confección deportiva.",
    stock: 8,
  },
];