/**
 * Utility functions for optimizing images across the application.
 * Automatically injects responsive sizes and modern formats (WebP/AVIF)
 * for Cloudinary and Unsplash URLs.
 */

export const FALLBACK_HOTEL_IMG =
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&auto=format&fit=crop&q=80";

export const FALLBACK_ROOM_IMG =
  "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&auto=format&fit=crop&q=80";

export function getOptimizedImageUrl(url, width = 600, quality = "auto") {
  if (!url || typeof url !== "string") return FALLBACK_HOTEL_IMG;

  // Cloudinary on-the-fly optimization
  if (url.includes("res.cloudinary.com") && url.includes("/upload/")) {
    const uploadIndex = url.indexOf("/upload/");
    const prefix = url.substring(0, uploadIndex + 8);
    const suffix = url.substring(uploadIndex + 8);

    // If already has transformation parameters like f_auto or w_, avoid duplicating
    if (/^(f_|w_|c_|q_)/.test(suffix)) {
      return url;
    }
    return `${prefix}f_auto,q_${quality},w_${width},c_limit/${suffix}`;
  }

  // Unsplash on-the-fly optimization
  if (url.includes("images.unsplash.com")) {
    try {
      const parsed = new URL(url);
      parsed.searchParams.set("auto", "format");
      parsed.searchParams.set("fit", "crop");
      parsed.searchParams.set("w", String(width));
      parsed.searchParams.set("q", typeof quality === "number" ? String(quality) : "80");
      return parsed.toString();
    } catch {
      return url;
    }
  }

  return url;
}
