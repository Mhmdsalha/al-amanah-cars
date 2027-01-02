import { notFound } from "next/navigation";
import { CarForm } from "@/components/dashboard/car-form";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { requireStaff } from "@/lib/supabase/staff";
import type { Car } from "@/lib/types/car";

export default async function EditCarPage({ params }: { params: Promise<{ id: string }> }) {
  const { supabase } = await requireStaff();
  const { data: car } = await supabase.from("cars").select("*").eq("id", (await params).id).maybeSingle<Car>();

  if (!car) {
    notFound();
  }

  return (
    <DashboardShell title="تعديل السيارة">
      <CarForm car={car} />
    </DashboardShell>
  );
}
