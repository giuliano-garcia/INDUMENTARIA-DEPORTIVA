import { useEffect, useState } from "react";
import { getAllProducts, getProductsByStyle } from "../services/ecommerceApi";
import type { Product } from "../types/product";

export function useProducts(selectedStyle: string) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);

      try {
        const data = selectedStyle.trim()
          ? await getProductsByStyle(selectedStyle.trim())
          : await getAllProducts();

        if (!cancelled) {
          setProducts(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Error inesperado al cargar productos");
          setProducts([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [selectedStyle]);

  return { products, loading, error };
}