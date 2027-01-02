"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createPhotoName, createSafeJpeg } from "@/lib/photos";
import { requireStaff } from "@/lib/supabase/staff";
import type { CarStatus, SellRequestStatus } from "@/lib/types/car";
import { type FieldErrors, carStatusLabels, readCar, requestStatusLabels } from "@/lib/validation";

export type CarFormState = { errors: FieldErrors; message: string };
export type ActionResult = { error: string };

const carBucket = "car-images";
const requestBucket = "sell-request-photos";
const failure = "ما انحفظ التغيير. جرّب مرة ثانية.";
const success: ActionResult = { error: "" };

function getPhotoPrefix() {
  return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${carBucket}/`;
}

/** The photos kept in our bucket. Demo photos are files of the site itself and are never deleted. */
function getPhotoPaths(images: string[]) {
  const prefix = getPhotoPrefix();

  return images.filter((image) => image.startsWith(prefix)).map((image) => image.slice(prefix.length));
}

function report(action: string, error: { message: string } | null) {
  if (error) {
    console.error(`[dashboard] ${action}`, error.message);
  }
}

// Every public page can show cars, so all of them are refreshed.
function refreshSite() {
  revalidatePath("/", "layout");
}

export async function uploadCarPhoto(form: FormData): Promise<{ error: string } | { url: string }> {
  const { supabase } = await requireStaff();
  const photo = await createSafeJpeg(form.get("photo"), 2000);

  if (!photo) {
    return { error: "ما قدرنا نقرأ هذه الصورة. جرّب صورة JPG أو PNG." };
  }

  const name = createPhotoName();
  const { error } = await supabase.storage.from(carBucket).upload(name, photo, { contentType: "image/jpeg" });

  report("uploadCarPhoto", error);

  return error ? { error: "ما انرفعت الصورة. جرّب مرة ثانية." } : { url: getPhotoPrefix() + name };
}

export async function saveCar(carId: string | null, _state: CarFormState, form: FormData): Promise<CarFormState> {
  const { supabase } = await requireStaff();
  const { car, errors } = readCar(form, getPhotoPrefix());

  if (Object.keys(errors).length) {
    return { errors, message: "راجع الحقول المعلّمة." };
  }

  const { data: previous } = carId
    ? await supabase.from("cars").select("images").eq("id", carId).maybeSingle()
    : { data: null };
  const query = carId ? supabase.from("cars").update(car).eq("id", carId) : supabase.from("cars").insert(car);
  const { data: saved, error } = await query.select("id");

  report("saveCar", error);

  // An update that matches no row is not an error for the database.
  if (error || !saved.length) {
    return { errors: {}, message: failure };
  }

  const removedPhotos = getPhotoPaths(previous?.images ?? []).filter((path) => !getPhotoPaths(car.images).includes(path));

  if (removedPhotos.length) {
    report("remove old photos", (await supabase.storage.from(carBucket).remove(removedPhotos)).error);
  }

  refreshSite();
  redirect("/dashboard");
}

export async function setCarStatus(carId: string, status: CarStatus): Promise<ActionResult> {
  const { supabase } = await requireStaff();

  if (!Object.hasOwn(carStatusLabels, status)) {
    return { error: failure };
  }

  const { data, error } = await supabase.from("cars").update({ status }).eq("id", String(carId)).select("id");

  report("setCarStatus", error);

  if (error || !data.length) {
    return { error: failure };
  }

  refreshSite();
  return success;
}

export async function deleteCar(carId: string): Promise<ActionResult> {
  const { supabase } = await requireStaff();
  const { data, error } = await supabase.from("cars").delete().eq("id", String(carId)).select("images");

  report("deleteCar", error);

  if (error || !data.length) {
    return { error: failure };
  }

  const photos = getPhotoPaths(data[0].images);

  if (photos.length) {
    report("remove car photos", (await supabase.storage.from(carBucket).remove(photos)).error);
  }

  refreshSite();
  return success;
}

export async function setRequestStatus(requestId: string, status: SellRequestStatus): Promise<ActionResult> {
  const { supabase } = await requireStaff();

  if (!Object.hasOwn(requestStatusLabels, status)) {
    return { error: failure };
  }

  const { data, error } = await supabase.from("sell_requests").update({ status }).eq("id", String(requestId)).select("id");

  report("setRequestStatus", error);

  if (error || !data.length) {
    return { error: failure };
  }

  revalidatePath("/dashboard", "layout");
  return success;
}

export async function deleteRequest(requestId: string): Promise<ActionResult> {
  const { supabase } = await requireStaff();
  const { data: request } = await supabase.from("sell_requests").select("images").eq("id", String(requestId)).maybeSingle();

  if (!request) {
    return { error: failure };
  }

  // Photos go first. If this fails the request stays, so its photos are never left behind unseen.
  if (request.images.length) {
    const { error } = await supabase.storage.from(requestBucket).remove(request.images);

    report("remove request photos", error);

    if (error) {
      return { error: failure };
    }
  }

  const { error } = await supabase.from("sell_requests").delete().eq("id", String(requestId));

  report("deleteRequest", error);

  if (error) {
    return { error: failure };
  }

  revalidatePath("/dashboard", "layout");
  return success;
}
