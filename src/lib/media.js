// Sizes and still frames of the files in public/. New image? Add its width and height to src/data/imageSizes.json.
import SIZES from "@/data/imageSizes.json";

/** width and height of one of our images, so the page doesn't jump while it loads */
export const sizeOf = (src) => (SIZES[src] ? { width: SIZES[src][0], height: SIZES[src][1] } : {});
/** "/videos/ai-d2c.mp4" → its still frame */
export const posterOf = (src) => src.replace("/videos/", "/images/posters/").replace(/\.mp4$/, ".webp");
