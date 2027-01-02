import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  description: "ما المعلومات التي يحفظها موقع معرض الأمانة للسيارات، ولماذا، وكيف تطلب حذفها.",
  title: "سياسة الخصوصية",
};

const sections = [
  {
    title: "نموذج بيع سيارتك",
    points: [
      "نحفظ ما تكتبه: اسمك ورقم هاتفك ومواصفات سيارتك وصورها.",
      "نستخدمها لمراجعة سيارتك والتواصل معك فقط. يراها موظفو المعرض المسجّلون وحدهم.",
      "نزيل من الصور بياناتها المخفية، مثل مكان التصوير، قبل حفظها. قد تظهر لوحة السيارة في الصورة نفسها، فغطّها إذا أردت.",
    ],
  },
  {
    title: "مساعد المعرض وقراءة وصف السيارة",
    points: [
      "ما تكتبه للمساعد أو في وصف صفحة التقدير يُرسل إلى خدمة Gemini من Google لتجهيز الرد، وقد تستخدمه Google لتحسين خدماتها.",
      "نحذف أرقام الهواتف والإيميلات التي نتعرف عليها قبل الإرسال، لكن الأفضل ألا تكتب معلومات شخصية.",
      "لا نحفظ المحادثات عندنا.",
    ],
  },
  {
    title: "المفضلة",
    points: ["السيارات التي تحفظها تبقى في متصفحك فقط. تختفي إذا مسحت بيانات المتصفح."],
  },
  {
    title: "الحماية من الإساءة",
    points: [
      "نعدّ محاولات إرسال النموذج وتسجيل الدخول لكل زائر. نحفظ لذلك رمزًا مشتقًا من عنوان الإنترنت، لا العنوان نفسه، ونمحوه بعد يوم أو عند أول محاولة بعده.",
      "لا نستخدم إعلانات ولا أدوات تتبع. ملفات الارتباط (cookies) لدخول الموظفين فقط.",
    ],
  },
  {
    title: "أين تُحفظ المعلومات",
    points: [
      "الموقع مستضاف على Vercel، والطلبات والصور محفوظة عند Supabase في الولايات المتحدة. تسجّل Vercel بيانات الزيارات التقنية مثل عنوان الإنترنت لتشغيل الموقع.",
    ],
  },
  {
    title: "حذف معلوماتك",
    points: ["تواصل معنا على واتساب واذكر رقم الهاتف الذي أرسلته في النموذج، لنحذف طلبك وصوره نهائيًا."],
  },
  {
    title: "عن هذا الموقع",
    points: ["هذا الموقع مشروع لعرض الأعمال، وسياراته وبيانات المعرض فيه توضيحية. لا ترسل معلومات لا تريد مشاركتها."],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-navy-950 pt-8 text-body-copy md:pt-12">
        <div className="mx-auto grid max-w-3xl gap-2 px-4 pb-8 md:px-8 md:pb-12">
          <h1 className="font-heading text-4xl font-bold leading-tight text-white md:text-5xl">سياسة الخصوصية</h1>
          <p className="text-base leading-8 text-body-copy/76">آخر تحديث: 2 كانون الثاني 2027</p>
        </div>
        <div className="rounded-t-[1.75rem] bg-white pb-16 pt-8 text-navy-950 md:rounded-t-[3.25rem] md:pt-12">
          <div className="mx-auto grid max-w-3xl gap-8 px-4 md:px-8">
            {sections.map((section) => (
              <section className="grid gap-3" key={section.title}>
                <h2 className="font-heading text-xl font-bold">{section.title}</h2>
                <ul className="grid list-disc gap-2 ps-5 text-base leading-8 text-slate-700">
                  {section.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
