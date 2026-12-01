import { useState } from "react";
import { HiOutlinePhoto } from "react-icons/hi2";
import { resolveProductImageUrl } from "../utils/helpers";

type ProductImageProps = {
  src?: string | null;
  name: string;
  variant?: "thumbnail" | "detail";
};

const ProductImage = ({
  src,
  name,
  variant = "thumbnail",
}: ProductImageProps) => {
  const imageUrl = resolveProductImageUrl(src ?? null);
  const [failedSource, setFailedSource] = useState<string | null>(null);
  let validUrl = false;

  if (imageUrl) {
    try {
      const url = new URL(imageUrl);
      validUrl = url.protocol === "http:" || url.protocol === "https:";
    } catch {
      validUrl = false;
    }
  }

  const detail = variant === "detail";
  const unavailable =
    Boolean(imageUrl) && (!validUrl || failedSource === imageUrl);
  const label = unavailable ? "Product image unavailable" : "No product image";

  return (
    <div
      className={`flex relative shrink-0 items-center justify-center overflow-hidden rounded-md border border-border bg-secondary-surface ${
        detail ? "aspect-4/3 w-full" : "h-12 w-12"
      }`}
    >
      {imageUrl && validUrl && !unavailable ? (
        <img
          src={imageUrl}
          alt={name}
          width={detail ? 640 : 48}
          height={detail ? 480 : 48}
          loading={detail ? "eager" : "lazy"}
          className={`h-full w-full ${detail ? "object-contain" : "object-cover"}`}
          ref={(image) => {
            if (image?.complete && image.naturalWidth === 0) {
              setFailedSource(imageUrl);
            }
          }}
          onError={() => setFailedSource(imageUrl)}
        />
      ) : (
        <div
          role="img"
          aria-label={`${label}: ${name}`}
          title={label}
          className="flex flex-col items-center gap-2 p-2 text-secondary-text"
        >
          <HiOutlinePhoto
            className={detail ? "h-12 w-12" : "h-6 w-6"}
            aria-hidden="true"
          />
          {detail && <p className="text-sm">{label}</p>}
        </div>
      )}
    </div>
  );
};

export default ProductImage;
