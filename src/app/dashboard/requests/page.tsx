import { deleteRequest, setRequestStatus } from "@/app/dashboard/actions";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { DeleteButton } from "@/components/dashboard/delete-button";
import { StatusSelect } from "@/components/dashboard/status-select";
import { requireStaff } from "@/lib/supabase/staff";
import type { SellRequest } from "@/lib/types/car";
import { formatPrice } from "@/lib/utils/format-price";
import { requestStatusLabels } from "@/lib/validation";

const photoLinkSeconds = 10 * 60;
const dateFormatter = new Intl.DateTimeFormat("ar-JO-u-nu-latn", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Amman",
});

export default async function DashboardRequestsPage() {
  const { supabase } = await requireStaff();
  const { data: requests, error } = await supabase
    .from("sell_requests")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100)
    .returns<SellRequest[]>();
  const paths = requests?.flatMap((request) => request.images) ?? [];
  // The bucket is private. These links stop working after ten minutes.
  const { data: links } = paths.length
    ? await supabase.storage.from("sell-request-photos").createSignedUrls(paths, photoLinkSeconds)
    : { data: [] };
  const photoUrls = new Map(links?.map((link) => [link.path, link.signedUrl]));

  return (
    <DashboardShell title="طلبات البيع">
      {error ? <p role="alert">ما قدرنا نحمّل الطلبات. حدّث الصفحة.</p> : null}
      {requests?.length === 0 ? <p>لا توجد طلبات بعد. ستظهر هنا عند إرسالها من صفحة «بيع سيارتك».</p> : null}
      <ul className="grid gap-4">
        {requests?.map((request) => {
          const title = `${request.car_brand} ${request.car_model} ${request.car_year}`;

          return (
            <li className="grid gap-4 rounded-3xl border border-slate-200 bg-white p-5" key={request.id}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="grid gap-1">
                  <h2 className="break-words text-lg font-bold">{title}</h2>
                  <p className="text-sm text-slate-600">
                    {request.car_mileage.toLocaleString("en-US")} كم ·{" "}
                    {request.car_price ? `السعر المتوقع ${formatPrice(request.car_price)}` : "بدون سعر متوقع"}
                  </p>
                  <p className="text-sm text-slate-600">{dateFormatter.format(new Date(request.created_at))}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <StatusSelect
                    label={`حالة طلب ${title}`}
                    labels={requestStatusLabels}
                    onSave={setRequestStatus.bind(null, request.id)}
                    value={request.status}
                  />
                  <DeleteButton label={`حذف طلب ${title}`} onDelete={deleteRequest.bind(null, request.id)} />
                </div>
              </div>
              <p className="text-base font-bold">
                {request.owner_name} ·{" "}
                <a className="text-red-700 underline underline-offset-4" dir="ltr" href={`tel:${request.owner_phone}`}>
                  {request.owner_phone}
                </a>
              </p>
              {request.car_description ? (
                <p className="whitespace-pre-line break-words text-base leading-8 text-slate-700">{request.car_description}</p>
              ) : null}
              {request.images.length ? (
                <div className="flex flex-wrap gap-3">
                  {request.images.map((path, index) => {
                    const url = photoUrls.get(path);

                    return url ? (
                      <a href={url} key={path} rel="noreferrer" target="_blank">
                        {/* The image optimizer would keep a public copy of these private photos. */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img alt={`${title}، صورة ${index + 1}`} className="h-28 w-36 rounded-2xl object-cover" loading="lazy" src={url} />
                      </a>
                    ) : null;
                  })}
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </DashboardShell>
  );
}
