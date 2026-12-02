const SITE = "https://free-image-resizer.web-free.site";

/** Static how-to guides (English only) under public/en/… */
export const guidePages = [
  {
    slug: "how-to-resize-an-image-for-instagram",
    title: "How to resize an image for Instagram",
    path: "/en/how-to-resize-an-image-for-instagram/",
  },
  {
    slug: "how-to-resize-a-photo-for-an-id-document",
    title: "How to resize a photo for an ID document",
    path: "/en/how-to-resize-a-photo-for-an-id-document/",
  },
  {
    slug: "how-to-resize-an-image-to-1080x1080-for-instagram",
    title: "How to resize an image to 1080×1080 for Instagram",
    path: "/en/how-to-resize-an-image-to-1080x1080-for-instagram/",
  },
  {
    slug: "how-to-resize-a-photo-to-2x2-inches-600x600-pixels",
    title: "How to resize a photo to 2×2 inches (600×600 px)",
    path: "/en/how-to-resize-a-photo-to-2x2-inches-600x600-pixels/",
  },
] as const;

export function guideUrl(path: string): string {
  return `${SITE}${path}`;
}