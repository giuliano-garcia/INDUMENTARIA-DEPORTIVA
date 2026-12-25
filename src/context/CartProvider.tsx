import { useCallback, useMemo, useState, type ReactNode } from "react";
import { CartContext, type CartLine, type CartState } from "./cartContext";
import type { ProductId } from "../types/product";

const CART_STORAGE_KEY = "steps_cart";
const UNLIMITED_STOCK = Number.MAX_SAFE_INTEGER;

function isStoredCartLine(value: unknown): value is {
  productId: string | number;
  quantity: number;
} {
  if (typeof value !== "object" || value === null) return false;

  const line = value as Record<string, unknown>;
  return (
    (typeof line.productId === "string" && line.productId.length > 0) ||
    (typeof line.productId === "number" && Number.isInteger(line.productId))
  ) && typeof line.quantity === "number" &&
    Number.isInteger(line.quantity) &&
    line.quantity > 0;
}

function readStoredCart(): CartState {
  let storedCart: string | null;
  try {
    storedCart = localStorage.getItem(CART_STORAGE_KEY);
  } catch {
    return {
      items: [],
      error:
        "No se pudo acceder al almacenamiento del carrito. Revisá la configuración del navegador.",
    };
  }

  if (storedCart === null) return { items: [], error: "" };

  let parsedCart: unknown;
  try {
    parsedCart = JSON.parse(storedCart);
  } catch {
    return { items: [], error: "No se pudo leer el carrito guardado." };
  }

  if (!Array.isArray(parsedCart) || !parsedCart.every(isStoredCartLine)) {
    return { items: [], error: "El formato del carrito guardado no es válido." };
  }

  return {
    items: parsedCart.map((line) => ({
      productId: String(line.productId),
      quantity: line.quantity,
    })),
    error: "",
  };
}

function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartState>(readStoredCart);

  const commitItems = useCallback(
    (items: CartLine[]) => {
      if (cart.error) return false;

      try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
        setCart({ items, error: "" });
        return true;
      } catch {
        setCart((currentCart) => ({
          ...currentCart,
          error:
            "No se pudo guardar el carrito. Verificá el almacenamiento del navegador e intentá nuevamente.",
        }));
        return false;
      }
    },
    [cart.error],
  );

  const addItem = useCallback(
    (
      productId: ProductId,
      quantity = 1,
      stock = UNLIMITED_STOCK,
    ) => {
      if (
        cart.error ||
        !productId ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        !Number.isInteger(stock) ||
        stock < 1
      ) {
        return false;
      }

      const currentQuantity =
        cart.items.find((line) => line.productId === productId)?.quantity ?? 0;
      const nextQuantity = Math.min(currentQuantity + quantity, stock);
      if (nextQuantity === currentQuantity) return false;

      const nextItems = cart.items.some((line) => line.productId === productId)
        ? cart.items.map((line) =>
            line.productId === productId
              ? { ...line, quantity: nextQuantity }
              : line,
          )
        : [...cart.items, { productId, quantity: nextQuantity }];

      return commitItems(nextItems);
    },
    [cart.error, cart.items, commitItems],
  );

  const removeItem = useCallback(
    (productId: ProductId) => {
      commitItems(cart.items.filter((line) => line.productId !== productId));
    },
    [cart.items, commitItems],
  );

  const setQuantity = useCallback(
    (
      productId: ProductId,
      quantity: number,
      stock = UNLIMITED_STOCK,
    ) => {
      if (cart.error) return;
      if (quantity < 1) {
        removeItem(productId);
        return;
      }
      if (
        !Number.isInteger(quantity) ||
        !Number.isInteger(stock) ||
        stock < 1
      ) {
        return;
      }

      commitItems(
        cart.items.map((line) =>
          line.productId === productId
            ? { ...line, quantity: Math.min(quantity, stock) }
            : line,
        ),
      );
    },
    [cart.error, cart.items, commitItems, removeItem],
  );

  const quantityOf = useCallback(
    (productId: ProductId) =>
      cart.items.find((line) => line.productId === productId)?.quantity ?? 0,
    [cart.items],
  );

  const value = useMemo(
    () => ({
      ...cart,
      itemCount: cart.items.reduce((total, line) => total + line.quantity, 0),
      addItem,
      removeItem,
      setQuantity,
      quantityOf,
    }),
    [addItem, cart, quantityOf, removeItem, setQuantity],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export default CartProvider;
