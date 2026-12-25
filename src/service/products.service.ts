import { get } from "../api/client";
import { mapProduct, type ProductDto } from "../api/product.mapper";
import { mockProducts } from "../data/products.mock";
import type { Product, ProductId } from "../types/product";

export interface ProductFilters {
  category?: string;
  featured?: boolean;
  onSale?: boolean;
  search?: string;
}

const useMockData = import.meta.env.VITE_DATA_SOURCE !== "api";

function toQueryString(filters: ProductFilters): string {
  const params = new URLSearchParams();
  if (filters.category) params.set("category", filters.category);
  if (filters.featured !== undefined) {
    params.set("featured", String(filters.featured));
  }
  if (filters.onSale !== undefined) {
    params.set("onSale", String(filters.onSale));
  }
  if (filters.search?.trim()) params.set("search", filters.search.trim());

  const query = params.toString();
  return query ? `?${query}` : "";
}

function filterMockProducts(filters: ProductFilters): Product[] {
  const normalizedSearch = filters.search?.trim().toLocaleLowerCase("es") ?? "";

  return mockProducts.filter((product) => {
    const matchesCategory =
      !filters.category || product.category.id === filters.category;
    const matchesFeatured =
      filters.featured === undefined || product.isFeatured === filters.featured;
    const matchesSale =
      filters.onSale === undefined || product.isOnSale === filters.onSale;
    const searchableText = [
      product.name,
      product.description,
      product.category.name,
      product.brand ?? "",
    ]
      .join(" ")
      .toLocaleLowerCase("es");
    const matchesSearch =
      !normalizedSearch || searchableText.includes(normalizedSearch);

    return matchesCategory && matchesFeatured && matchesSale && matchesSearch;
  });
}

export async function getProducts(filters: ProductFilters = {}): Promise<Product[]> {
  if (useMockData) return filterMockProducts(filters);

  const products = await get<ProductDto[]>(`/products${toQueryString(filters)}`);
  return products.map(mapProduct);
}

export async function getProductById(id: ProductId): Promise<Product | null> {
  if (useMockData) {
    return mockProducts.find((product) => product.id === id) ?? null;
  }

  const product = await get<ProductDto>(`/products/${encodeURIComponent(id)}`);
  return mapProduct(product);
}

export function getFeaturedProducts(): Promise<Product[]> {
  return getProducts({ featured: true });
}

export function getProductsByCategory(category: string): Promise<Product[]> {
  return getProducts({ category });
}

export function searchProducts(search: string): Promise<Product[]> {
  return getProducts({ search });
}

export function getProductsOnSale(): Promise<Product[]> {
  return getProducts({ onSale: true });
}
