import { getDict } from "@/lib/i18n";
import { ogImage, ogSize, ogContentType } from "@/lib/og";

// The page sets its own Open Graph title, which drops the image of app/(cs); this gives it the same card.
export const alt = getDict("cs").meta.ogTitle;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage("cs");
}
