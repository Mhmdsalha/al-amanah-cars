"use server";

import { createPhotoName, createSafeJpeg } from "@/lib/photos";
import { isOverLimit } from "@/lib/supabase/attempts";
import { canSaveSellRequests } from "@/lib/supabase/env";
import { createServiceClient } from "@/lib/supabase/server";
import { type FieldErrors, maxRequestPhotos, readSellRequest } from "@/lib/validation";

export type SellFormState = { errors: FieldErrors; isSent: boolean; message: string };

const bucket = "sell-request-photos";
const hour = 60 * 60;

function refuse(message: string, errors: FieldErrors = {}): SellFormState {
  return { errors, isSent: false, message };
}

export async function sendSellRequest(_state: SellFormState, form: FormData): Promise<SellFormState> {
  const sent: SellFormState = { errors: {}, isSent: true, message: "" };

  if (!canSaveSellRequests()) {
    return refuse("النموذج غير متاح الآن. أرسل التفاصيل على واتساب.");
  }

  // People never see this field. Programs that fill in every field do.
  if (form.get("website")) {
    return sent;
  }

  const { errors, request } = readSellRequest(form);
  const files = form.getAll("photos").filter((file) => file instanceof File && file.size);

  if (files.length > maxRequestPhotos) {
    errors.photos = `أقصى عدد للصور ${maxRequestPhotos}.`;
  }

  if (Object.keys(errors).length) {
    return refuse("راجع الحقول المعلّمة.", errors);
  }

  // The second limit protects the free storage when requests come from many addresses.
  const isLimited =
    (await isOverLimit("sell-request", { max: 3, windowSeconds: hour })) ||
    (await isOverLimit("sell-request-total", { max: 60, windowSeconds: 24 * hour }, "all"));

  if (isLimited) {
    return refuse("وصلتنا طلبات كثيرة. جرّب بعد ساعة، أو أرسل التفاصيل على واتساب.");
  }

  const photos: Buffer[] = [];

  // One at a time, because decoding several photos together can use up the server's memory.
  for (const file of files) {
    const photo = await createSafeJpeg(file, 1600);

    if (!photo) {
      return refuse("راجع الصور.", { photos: "ما قدرنا نقرأ إحدى الصور. جرّب صور JPG أو PNG." });
    }

    photos.push(photo);
  }

  const supabase = createServiceClient();
  const storage = supabase.storage.from(bucket);
  const images = photos.map(createPhotoName);
  const uploads = await Promise.all(
    photos.map((photo, index) => storage.upload(images[index], photo, { contentType: "image/jpeg" })),
  );
  const uploadError = uploads.find((upload) => upload.error)?.error;
  const { error } = uploadError
    ? { error: uploadError }
    : await supabase.from("sell_requests").insert({ ...request, images });

  if (error) {
    // The message names the failure only. What the visitor wrote is never logged.
    console.error("[sell-request]", error.message);

    if (images.length) {
      await storage.remove(images);
    }

    return refuse("ما وصل الطلب. جرّب مرة ثانية، أو أرسل التفاصيل على واتساب.");
  }

  return sent;
}
