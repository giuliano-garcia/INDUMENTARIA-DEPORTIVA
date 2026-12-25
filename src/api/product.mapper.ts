import type { Product, ProductCategory, ProductImage } from "../types/product";

export interface ProductDto
  extends Omit<Product, "id" | "category" | "images" | "isFeatured" | "isNew" | "isOnSale"> {
  id: string | number;
  category: ProductCategory | string;
  images?: Array<ProductImage | string> | null;
  image?: string | null;
  isFeatured?: boolean;
  isNew?: boolean;
  isOnSale?: boolean;
}

export function mapProduct(dto: ProductDto): Product {
  const { image: legacyImage, ...productData } = dto;
  const category =
    typeof dto.category === "string"
      ? { id: dto.category, name: dto.category }
      : dto.category;
  const images = (dto.images ?? [])
    .map((image) =>
      typeof image === "string"
        ? { url: image, alt: dto.name }
        : image,
    )
    .filter((image) => image.url.trim().length > 0);

  if (images.length === 0 && legacyImage) {
    images.push({ url: legacyImage, alt: dto.name });
  }

  return {
    ...productData,
    id: String(dto.id),
    category,
    images,
    isFeatured: dto.isFeatured ?? false,
    isNew: dto.isNew ?? false,
    isOnSale:
      dto.isOnSale ??
      (dto.originalPrice !== undefined && dto.originalPrice > dto.price),
  };
}
