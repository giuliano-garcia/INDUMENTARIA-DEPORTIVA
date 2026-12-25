import { useEffect, useState } from "react";
import { getCategories } from "../service/categories.service";
import type { Category } from "../types/category";
import { getErrorMessage } from "../utils/errorMessage";

interface CategoriesState {
  categories: Category[];
  isLoading: boolean;
  error: string | null;
}

export function useCategories(): CategoriesState {
  const [state, setState] = useState<CategoriesState>({
    categories: [],
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    let active = true;
    getCategories()
      .then((categories) => {
        if (active) setState({ categories, isLoading: false, error: null });
      })
      .catch((error: unknown) => {
        if (active) {
          setState({
            categories: [],
            isLoading: false,
            error: getErrorMessage(
              error,
              "No se pudieron cargar las categorías. Verificá la conexión e intentá nuevamente.",
            ),
          });
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return state;
}
