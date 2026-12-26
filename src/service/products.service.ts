import { get } from "../api/client";
import { mapProduct, type ProductDto } from "../api/product.mapper";
import { mockProducts } from "../data/products.mock";
import type { Product, ProductId } from "../types/product";

export interface ProductFilters { category?: string; featured?: boolean; onSale?: boolean; search?: string }
export const ADMIN_PRODUCTS_KEY = "steps_admin_products";
const useMockData = import.meta.env.VITE_DATA_SOURCE !== "api";

export function getStoredProducts(): Product[] {
  if (!useMockData) return [...mockProducts];
  try {
    const raw = localStorage.getItem(ADMIN_PRODUCTS_KEY);
    if (raw) { const parsed: unknown = JSON.parse(raw); if (Array.isArray(parsed)) return parsed as Product[]; }
  } catch { /* Se utiliza el catálogo inicial si el almacenamiento no es válido. */ }
  return [...mockProducts];
}
export function saveProducts(products: Product[]): void { localStorage.setItem(ADMIN_PRODUCTS_KEY, JSON.stringify(products)); }
export function createProduct(product: Omit<Product, "id">): Product {
  const created = { ...product, id: globalThis.crypto?.randomUUID?.() ?? String(Date.now()) };
  saveProducts([...getStoredProducts(), created]); return created;
}
export function updateProduct(product: Product): void { saveProducts(getStoredProducts().map((item) => item.id === product.id ? product : item)); }
export function deleteProduct(id: ProductId): void { saveProducts(getStoredProducts().filter((item) => item.id !== id)); }

function filterProducts(products: Product[], filters: ProductFilters): Product[] {
  const term = filters.search?.trim().toLocaleLowerCase("es") ?? "";
  return products.filter((product) => (!filters.category || product.category.id === filters.category) && (filters.featured === undefined || product.isFeatured === filters.featured) && (filters.onSale === undefined || product.isOnSale === filters.onSale) && (!term || [product.name, product.description, product.category.name, product.brand ?? ""].join(" ").toLocaleLowerCase("es").includes(term)));
}
function query(filters: ProductFilters): string { const params = new URLSearchParams(); Object.entries(filters).forEach(([key, value]) => { if (value !== undefined && value !== "") params.set(key, String(value)); }); return params.size ? `?${params}` : ""; }
export async function getProducts(filters: ProductFilters = {}): Promise<Product[]> {
  if (useMockData) return filterProducts(getStoredProducts(), filters);
  return (await get<ProductDto[]>(`/products${query(filters)}`)).map(mapProduct);
}
export async function getProductById(id: ProductId): Promise<Product | null> {
  if (useMockData) return getStoredProducts().find((product) => product.id === id) ?? null;
  const product = await get<ProductDto>(`/products/${encodeURIComponent(id)}`); return mapProduct(product);
}
export function getFeaturedProducts(): Promise<Product[]> { return getProducts({ featured: true }); }
export function getProductsByCategory(category: string): Promise<Product[]> { return getProducts({ category }); }
export function searchProducts(search: string): Promise<Product[]> { return getProducts({ search }); }
export function getProductsOnSale(): Promise<Product[]> { return getProducts({ onSale: true }); }
