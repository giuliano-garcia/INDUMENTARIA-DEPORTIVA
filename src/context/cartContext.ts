import { createContext } from "react";
import type { ProductId } from "../types/product";

export type CartLine = {
  productId: ProductId;
  quantity: number;
};

export type CartState = {
  items: CartLine[];
  error: string;
};

export type CartContextValue = CartState & {
  itemCount: number;
  addItem: (productId: ProductId, quantity?: number, stock?: number) => boolean;
  removeItem: (productId: ProductId) => void;
  setQuantity: (productId: ProductId, quantity: number, stock?: number) => void;
  quantityOf: (productId: ProductId) => number;
};

export const CartContext = createContext<CartContextValue | null>(null);
