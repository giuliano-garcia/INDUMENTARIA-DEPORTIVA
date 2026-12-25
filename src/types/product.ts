export type ProductId = string;

export interface ProductImage {
  url: string;
  alt: string;
}

export interface ProductCategory {
  id: string;
  name: string;
}

export interface Product {
  id: ProductId;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: ProductImage[];
  category: ProductCategory;
  brand?: string;
  sizes?: string[];
  colors?: string[];
  stock: number;
  isFeatured: boolean;
  isNew: boolean;
  isOnSale: boolean;
}
