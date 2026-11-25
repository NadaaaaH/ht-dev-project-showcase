const CLOUD_NAME = "dblv5trjd";
const VIDEO_TRANSFORM = "f_auto,q_auto,w_960";
const IMAGE_TRANSFORM = "f_auto,q_auto,w_960";

export type MediaItem =
  | { type: "video"; id: string }
  | { type: "image"; id: string };

export function buildVideoUrl(id: string) {
  return `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/${VIDEO_TRANSFORM}/${id}`;
}

export function buildVideoPosterUrl(id: string) {
  return `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/f_auto,q_auto,so_0/${id}.jpg`;
}

export function buildImageUrl(id: string) {
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${IMAGE_TRANSFORM}/${id}`;
}
