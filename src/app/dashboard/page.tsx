import Image from "next/image";
import Link from "next/link";
import { Pencil, Plus } from "lucide-react";
import { deleteCar, setCarStatus } from "@/app/dashboard/actions";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { DeleteButton } from "@/components/dashboard/delete-button";
import { StatusSelect } from "@/components/dashboard/status-select";
import { Button } from "@/components/ui/button";
import { requireStaff } from "@/lib/supabase/staff";
import type { Car } from "@/lib/types/car";
import { formatPrice } from "@/lib/utils/format-price";
import { carStatusLabels } from "@/lib/validation";

type ListedCar = Pick<Car, "id" | "images" | "mileage" | "price" | "status" | "title" | "year">;

export default async function DashboardCarsPage() {
  const { supabase } = await requireStaff();
  const { data, error } = await supabase
    .from("cars")
    .select("id,title,year,mileage,price,status,images")
    .order("created_at", { ascending: false })
    .limit(500)
    .returns<ListedCar[]>();

  return (
    <DashboardShell
      action={
        <Button asChild className="rounded-full px-6">
          <Link href="/dashboard/cars/new">
            <Plus aria-hidden="true" size={18} />
            أضف سيارة
          </Link>
        </Button>
      }
      title="السيارات"
    >
      {error ? <p role="alert">ما قدرنا نحمّل السيارات. حدّث الصفحة.</p> : null}
      {data?.length === 0 ? <p>لا توجد سيارات بعد. أضف أول سيارة.</p> : null}
      <ul className="grid gap-3">
        {data?.map((car) => (
          <li className="flex flex-wrap items-center gap-4 rounded-3xl border border-slate-200 bg-white p-4" key={car.id}>
            <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-2xl bg-slate-200">
              {car.images[0] ? <Image alt="" className="object-cover" fill sizes="96px" src={car.images[0]} /> : null}
            </div>
            <div className="grid min-w-48 flex-1 gap-1">
              <h2 className="font-bold">{car.title}</h2>
              <p className="text-sm text-slate-600">
                {car.year} · {car.mileage.toLocaleString("en-US")} كم · {formatPrice(car.price)}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <StatusSelect
                label={`حالة ${car.title}`}
                labels={carStatusLabels}
                onSave={setCarStatus.bind(null, car.id)}
                value={car.status}
              />
              <Link
                aria-label={`تعديل ${car.title}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-bold hover:bg-slate-100"
                href={`/dashboard/cars/${car.id}`}
              >
                <Pencil aria-hidden="true" size={18} />
                تعديل
              </Link>
              <DeleteButton label={`حذف ${car.title}`} onDelete={deleteCar.bind(null, car.id)} />
            </div>
          </li>
        ))}
      </ul>
    </DashboardShell>
  );
}
