import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "الصفحة غير موجودة | معرض الأمانة للسيارات",
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="grid min-h-[60vh] place-items-center bg-navy-950 px-4 py-20 text-center text-body-copy">
        <div className="grid max-w-lg justify-items-center gap-5">
          <p className="font-heading text-7xl font-bold text-red-500" dir="ltr">
            404
          </p>
          <h1 className="font-heading text-3xl font-bold leading-[1.4] text-white">لم نجد هذه الصفحة</h1>
          <p className="text-base leading-8 text-body-copy/76">
            قد تكون السيارة بيعت أو تغيّر الرابط. تصفّح السيارات المتاحة الآن.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild className="rounded-full px-6">
              <Link href="/cars">تصفّح السيارات</Link>
            </Button>
            <Button asChild className="rounded-full px-6" variant="outline">
              <Link href="/">الرئيسية</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
