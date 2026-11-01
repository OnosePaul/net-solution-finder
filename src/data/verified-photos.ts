/**
 * Exact-model manufacturer photographs for commercially important products that
 * previously showed a generic illustration. Each entry was checked visually against
 * the model; the source page is recorded beside it.
 */
import g5Bullet from "@/assets/ubiquiti/uvc-g5-bullet.webp.asset.json";

export const verifiedPhotos: Record<string, string> = {
  // https://store.ui.com/us/en/category/cameras-bullet/products/uvc-g5-bullet
  "ubiquiti-g5-bullet": g5Bullet.url,
};
