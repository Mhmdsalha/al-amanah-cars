"use client";

/** Shrinks a photo before upload, so phone photos of several megabytes send quickly. */
export async function shrinkPhoto(file: File, maxEdge: number): Promise<File> {
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  const scale = Math.min(1, maxEdge / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");

  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.78));

  if (!blob) {
    throw new Error("The photo could not be converted");
  }

  return new File([blob], "photo.jpg", { type: "image/jpeg" });
}
