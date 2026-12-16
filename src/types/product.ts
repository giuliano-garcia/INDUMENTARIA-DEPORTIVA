export interface Currency {
  id: string;
  format: string;
}

export interface Product {
  id: number;
  title: string;
  description: string;
  style: string;
  img: string;
  sizeList: string[];
  price: number;
  currency: Currency;
  installments: number;
  isFreeShipping: boolean;
}

export type NewProductPayload = Omit<Product, "id">;