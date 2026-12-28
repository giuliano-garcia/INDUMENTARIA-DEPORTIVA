import { sportProducts } from "../components/ProductCard/ProductCard";
import type { Product, ProductId } from "../types/product";

const STORAGE_KEY = "steps_products_v1";
const DELETED_KEY = "steps_deleted_product_ids_v1";

export interface ProductFilters {
  category?: string;
  featured?: boolean;
  onSale?: boolean;
  search?: string;
}

function readIds(key: string): Set<ProductId> {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw) as ProductId[];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

function writeIds(key: string, ids: Set<ProductId>): void {
  localStorage.setItem(key, JSON.stringify(Array.from(ids)));
}

function readStoredMap(): Map<ProductId, Product> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Map();
    const parsed = JSON.parse(raw) as Product[];
    if (!Array.isArray(parsed)) return new Map();
    return new Map(parsed.map((p) => [p.id, p]));
  } catch {
    return new Map();
  }
}

function writeStoredMap(map: Map<ProductId, Product>): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(map.values())));
}

export function getStoredProducts(): Product[] {
  const deletedIds = readIds(DELETED_KEY);
  const storedMap = readStoredMap();

  if (storedMap.size === 0 && !localStorage.getItem(STORAGE_KEY)) {
    const initial = sportProducts.filter((p) => !deletedIds.has(p.id));
    writeStoredMap(new Map(initial.map((p) => [p.id, p])));
    return initial;
  }

  const merged = new Map<ProductId, Product>();
  for (const product of sportProducts) {
    if (!deletedIds.has(product.id)) {
      merged.set(product.id, product);
    }
  }
  for (const [id, product] of storedMap.entries()) {
    if (!deletedIds.has(id)) {
      merged.set(id, product);
    }
  }

  return Array.from(merged.values());
}

export async function getProducts(
  filters: ProductFilters = {}
): Promise<Product[]> {
  const { category, featured, onSale, search } = filters;
  const products = getStoredProducts();
  const normalizedCategory = category?.trim();
  const normalizedSearch = search?.trim().toLowerCase();

  return products.filter((product) => {
    const matchesCategory =
      !normalizedCategory ||
      normalizedCategory === "Todas" ||
      product.category.name === normalizedCategory ||
      product.category.id === normalizedCategory;

    const matchesFeatured =
      featured === undefined || Boolean(product.isFeatured) === featured;

    const matchesOnSale =
      onSale === undefined || Boolean(product.isOnSale) === onSale;

    const matchesSearch =
      !normalizedSearch ||
      product.name.toLowerCase().includes(normalizedSearch) ||
      product.description.toLowerCase().includes(normalizedSearch) ||
      (product.brand?.toLowerCase().includes(normalizedSearch) ?? false);

    return matchesCategory && matchesFeatured && matchesOnSale && matchesSearch;
  });
}

export async function getProductById(id: ProductId): Promise<Product | null> {
  const found = getStoredProducts().find((product) => product.id === id);
  return found ?? null;
}

export function createProduct(payload: Omit<Product, "id">): Product {
  const id = `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const created: Product = {
    sizes: ["S", "M", "L", "XL"],
    colors: ["Negro"],
    ...payload,
    id,
  };

  const deletedIds = readIds(DELETED_KEY);
  deletedIds.delete(id);
  writeIds(DELETED_KEY, deletedIds);

  const current = getStoredProducts();
  const nextMap = new Map(current.map((p) => [p.id, p]));
  nextMap.set(created.id, created);
  writeStoredMap(nextMap);

  return created;
}

export function updateProduct(updated: Product): Product {
  const deletedIds = readIds(DELETED_KEY);
  deletedIds.delete(updated.id);
  writeIds(DELETED_KEY, deletedIds);

  const current = getStoredProducts();
  const nextMap = new Map(current.map((p) => [p.id, p]));
  nextMap.set(updated.id, updated);
  writeStoredMap(nextMap);

  return updated;
}

export function deleteProduct(productId: ProductId): void {
  const deletedIds = readIds(DELETED_KEY);
  deletedIds.add(productId);
  writeIds(DELETED_KEY, deletedIds);

  const storedMap = readStoredMap();
  storedMap.delete(productId);
  writeStoredMap(storedMap);
}

export function resetCatalogToDefault(): Product[] {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(DELETED_KEY);
  return getStoredProducts();
}