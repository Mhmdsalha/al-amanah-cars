import { CarForm } from "@/components/dashboard/car-form";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export default function NewCarPage() {
  return (
    <DashboardShell title="إضافة سيارة">
      <CarForm />
    </DashboardShell>
  );
}
