export function formatDate(date: string | Date): string {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "-";

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parsedDate);
}

export function resolveProductImageUrl(
  imageUrl: string | null,
): string | null {
  if (!imageUrl) return null;

  const mediaBase = import.meta.env.VITE_MEDIA_BASE_URL;

  if (!mediaBase) return imageUrl;

  try {
    const sourceUrl = new URL(imageUrl, mediaBase);

    if (!sourceUrl.pathname.startsWith("/storage/products/")) {
      return imageUrl;
    }

    return new URL(
      sourceUrl.pathname + sourceUrl.search,
      mediaBase,
    ).toString();
  } catch {
    return imageUrl;
  }
}