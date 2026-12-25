import { useState } from "react";
import type { ProductImage as ProductImageSource } from "../../types/product";

interface ProductImageProps {
  image?: ProductImageSource;
  alt: string;
  ratio?: "product" | "detail" | "square";
  className?: string;
}

function ProductImage({
  image,
  alt,
  ratio = "product",
  className = "",
}: ProductImageProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const showImage = image !== undefined && failedUrl !== image.url;
  const aspectClass =
    ratio === "detail"
      ? "aspect-[4/4.5]"
      : ratio === "square"
        ? "aspect-square"
        : "aspect-[4/5]";

  return (
    <div
      aria-label={showImage ? undefined : `Imagen no disponible: ${alt}`}
      className={`relative ${aspectClass} overflow-hidden bg-stride-dark ${className}`}
      role={showImage ? undefined : "img"}
    >
      {showImage ? (
        <img
          alt={image.alt || alt}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
          decoding="async"
          loading="lazy"
          onError={() => setFailedUrl(image.url)}
          src={image.url}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center border border-white/[0.06] text-center">
          <span className="text-xl font-extrabold tracking-[-0.09em] text-stride-bone/70">
            STEPS<span className="text-stride-lime">®</span>
          </span>
          <span className="mt-2 text-[8px] font-medium uppercase tracking-[0.16em] text-stride-muted">
            Imagen no disponible
          </span>
        </div>
      )}
    </div>
  );
}

export default ProductImage;
