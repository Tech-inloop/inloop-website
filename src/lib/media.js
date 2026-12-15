// Sizes and still frames of the files in public/. New image? Add its width and height to src/data/imageSizes.json.
import SIZES from "@/data/imageSizes.json";

/** width and height of one of our images, so the page doesn't jump while it loads */
export const sizeOf = (src) => (SIZES[src] ? { width: SIZES[src][0], height: SIZES[src][1] } : {});
/** "/videos/clip.mp4" or a Cloudinary video → its still frame */
export const posterOf = (src) =>
  src.includes("res.cloudinary.com")
    ? src.replace("/video/upload/q_auto/", "/video/upload/so_1,f_auto,q_auto,w_1280/").replace(/\.mp4$/, ".jpg")
    : src.replace("/videos/", "/images/posters/").replace(/\.mp4$/, ".webp");
