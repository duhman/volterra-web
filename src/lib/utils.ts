import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Convert a Sanity asset ref (image-<hash>-<w>x<h>-<ext>) to a CDN URL
 */
export function sanityImageUrl(
  assetRef: string,
  projectId = "your-sanity-project",
  dataset = "production",
): string {
  // assetRef format: image-<hash>-<w>x<h>-<ext>
  const parts = assetRef.replace("image-", "").split("-");
  const ext = parts.pop();
  const dimensions = parts.pop();
  const hash = parts.join("-");
  return `https://cdn.sanity.io/images/${projectId}/${dataset}/${hash}-${dimensions}.${ext}?auto=format`;
}
