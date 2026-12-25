import { get } from "../api/client";
import { mockCategories } from "../data/categories.mock";
import type { Category } from "../types/category";

const useMockData = import.meta.env.VITE_DATA_SOURCE !== "api";

export async function getCategories(): Promise<Category[]> {
  return useMockData ? mockCategories : get<Category[]>("/categories");
}
