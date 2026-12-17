import { getDict } from "@/lib/i18n";
import { ogImage, ogSize, ogContentType } from "@/lib/og";

export const alt = getDict("ru").meta.ogTitle;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage("ru");
}
