import { useEffect, useState } from "react";
import {
  getProductById,
  getProducts,
  type ProductFilters,
} from "../service/products.service";
import type { Product, ProductId } from "../types/product";
import { getErrorMessage } from "../utils/errorMessage";

interface ProductsState {
  products: Product[];
  isLoading: boolean;
  error: string | null;
}

interface ProductState {
  product: Product | null;
  isLoading: boolean;
  error: string | null;
}

interface ResolvedProductState extends ProductState {
  id: ProductId | null;
}

export function useProducts(filters: ProductFilters = {}): ProductsState {
  const { category, featured, onSale, search } = filters;
  const queryKey = JSON.stringify([category, featured, onSale, search]);
  const [state, setState] = useState<ProductsState & { queryKey: string }>({
    products: [],
    isLoading: true,
    error: null,
    queryKey: "",
  });

  useEffect(() => {
    let active = true;

    getProducts({ category, featured, onSale, search })
      .then((products) => {
        if (active) {
          setState({ products, isLoading: false, error: null, queryKey });
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setState({
            products: [],
            isLoading: false,
            error: getErrorMessage(
              error,
              "No se pudieron cargar los productos. Verificá la conexión e intentá nuevamente.",
            ),
            queryKey,
          });
        }
      });

    return () => {
      active = false;
    };
  }, [category, featured, onSale, queryKey, search]);

  return state.queryKey === queryKey
    ? state
    : { products: [], isLoading: true, error: null };
}

export function useProduct(id: ProductId | undefined): ProductState {
  const [state, setState] = useState<ResolvedProductState>({
    id: null,
    product: null,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    let active = true;

    if (!id) {
      return;
    }

    getProductById(id)
      .then((product) => {
        if (active) setState({ id, product, isLoading: false, error: null });
      })
      .catch((error: unknown) => {
        if (active) {
          setState({
            id,
            product: null,
            isLoading: false,
            error: getErrorMessage(
              error,
              "No se pudo cargar el producto. Verificá la conexión e intentá nuevamente.",
            ),
          });
        }
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (!id) return { product: null, isLoading: false, error: null };
  return state.id === id
    ? state
    : { product: null, isLoading: true, error: null };
}
