import "server-only";
import { randomUUID } from "node:crypto";
import sharp from "sharp";

const maxFileSize = 3 * 1024 * 1024;
const maxPixels = 40_000_000;

/**
 * Redraws the photo as a new JPEG. This refuses files that are not images, and drops hidden data
 * such as the place where the photo was taken. Returns null when the file cannot be read.
 */
export async function createSafeJpeg(file: FormDataEntryValue | null, maxEdge: number) {
  if (!(file instanceof File) || !file.size || file.size > maxFileSize) {
    return null;
  }

  try {
    return await sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: maxPixels })
      .rotate()
      .resize(maxEdge, maxEdge, { fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 80 })
      .toBuffer();
  } catch {
    return null;
  }
}

/** Random names reveal nothing and cannot overwrite another photo. */
export function createPhotoName() {
  return `${randomUUID()}.jpg`;
}
