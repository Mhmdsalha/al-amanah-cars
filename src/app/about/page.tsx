import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Briefcase,
  Car,
  CheckCircle2,
  Clock3,
  Handshake,
  KeyRound,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { getHomepageData } from "@/lib/data/homepage";
import { brandAssets, heroCustomerProfiles } from "@/lib/data/showroom-assets";
import { showroomInfo } from "@/lib/site";
import { createWhatsAppLink } from "@/lib/utils/whatsapp-link";

export const metadata: Metadata = {
  title: "من نحن | معرض الأمانة للسيارات",
  description:
    "تعرف على قصة معرض الأمانة للسيارات، تطور الشركة، شرائح العملاء، وطريقة الإدارة في اختيار وعرض السيارات بثقة.",
};

const managerImage = "/people/manager-portrait.jpg";

const heroValues = [
  {
    label: "اختيار",
    title: "لا تدخل السيارة للمخزون قبل أن نفهم سبب عرضها.",
  },
  {
    label: "شرح",
    title: "نحوّل التفاصيل الفنية إلى معلومة واضحة للعميل.",
  },
  {
    label: "متابعة",
    title: "القرار لا ينتهي عند السؤال الأول، بل عند اطمئنان العميل.",
  },
];

const evolutionStages = [
  {
    phase: "البداية",
    title: "الثقة قبل البيع",
    description:
      "بدأت الأمانة من فكرة بسيطة: العميل يحتاج سيارة مفهومة، لا كلامًا كثيرًا. لذلك كان الوضوح هو نقطة الانطلاق.",
    signal: "01",
  },
  {
    phase: "التوسع",
    title: "مخزون أقل عشوائية",
    description:
      "صار اختيار السيارات مبنيًا على الحالة، الاستخدام، وقيمة السيارة في السوق، لا على كثرة المعروض فقط.",
    signal: "02",
  },
  {
    phase: "التجربة",
    title: "زيارة تبدأ قبل الوصول",
    description:
      "طوّرنا طريقة العرض حتى يرى الزائر صورة أقرب للحقيقة، ويصل للمعرض بأسئلة محددة لا بحيرة واسعة.",
    signal: "03",
  },
  {
    phase: "اليوم",
    title: "معرض رقمي يخدم المعاينة",
    description:
      "الموقع لا يستبدل التجربة الواقعية، بل يجعلها أسرع وأوضح، من المقارنة الأولى حتى تسليم المفتاح.",
    signal: "04",
  },
];

const workPrinciples = [
  {
    icon: ShieldCheck,
    title: "ثقة قابلة للفهم",
    description:
      "نشرح الحالة والمواصفات بلغة مباشرة، حتى يعرف العميل ما الذي يراه وما الذي يجب أن يسأل عنه.",
  },
  {
    icon: KeyRound,
    title: "اختيار لا يربكك",
    description:
      "نرتب الخيارات حسب الحاجة الفعلية: عائلة، عمل، فخامة، كهرباء، أو استخدام يومي هادئ.",
  },
  {
    icon: CheckCircle2,
    title: "معاينة لها معنى",
    description:
      "الزيارة تكون أقصر وأكثر جدية عندما يعرف العميل السيارة الأقرب له قبل أن يصل.",
  },
  {
    icon: Award,
    title: "سمعة قبل الصفقة",
    description:
      "نقيس نجاح السيارة بعد البيع، عندما يعود العميل بسؤال جديد أو يرشح المعرض لشخص قريب.",
  },
];

const clientSegments = [
  {
    icon: Users,
    image: "/people/arab-client-family.jpg",
    title: "العائلات",
    description: "تبحث عن راحة، أمان، ومساحة واضحة بدون تعقيد في الشرح.",
    detail: "راحة وثقة",
  },
  {
    icon: Briefcase,
    image: "/people/arab-client-business.jpg",
    title: "أصحاب الأعمال",
    description: "يريدون سيارة لها حضور، وتبقى عملية في يوم مزدحم.",
    detail: "حضور عملي",
  },
  {
    icon: Sparkles,
    image: "/people/arab-client-electric.jpg",
    title: "عملاء الكهرباء",
    description: "يهتمون بالمدى، الشحن، التقنية، وتجربة القيادة الهادئة.",
    detail: "مدى وتقنية",
  },
  {
    icon: Car,
    image: "/people/arab-client-detail.jpg",
    title: "محبو التفاصيل",
    description: "يقارنون الأداء، التجهيزات، الحالة، والفروقات الصغيرة.",
    detail: "مقارنة دقيقة",
  },
];

const managerPrinciples = [
  "لا نعرض سيارة لا نستطيع شرحها بوضوح.",
  "السعر يجب أن يكون مفهومًا قبل أن يبدأ العميل بالتفاوض.",
  "الصورة القوية تفتح الحديث، لكن التفاصيل الصادقة هي التي تبني الثقة.",
];

const contactCards = [
  { icon: MapPin, label: "العنوان", value: showroomInfo.address },
  { icon: Clock3, label: "ساعات العمل", value: showroomInfo.hours },
  { icon: MessageCircle, label: "واتساب", value: showroomInfo.phoneDisplay },
];

function getStatLabel(label: string) {
  return label.replace("سعـداء", "سعداء");
}

export default async function AboutPage() {
  const homepageData = await getHomepageData();
  const whatsappHref = createWhatsAppLink();
  const contactHref = whatsappHref !== "#" ? whatsappHref : "/cars";
  const brandHighlights = Object.values(brandAssets).slice(0, 7);

  return (
    <>
      <Header />
      <main className="min-h-screen overflow-x-clip bg-navy-950 text-body-copy">
        <section className="relative overflow-hidden bg-[linear-gradient(135deg,_#0B1220_0%,_#111827_58%,_#070B13_100%)] px-4 py-12 md:px-8 md:py-20">
          <div className="pointer-events-none absolute inset-0 opacity-[0.1] [background-image:linear-gradient(rgba(255,255,255,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.16)_1px,transparent_1px)] [background-size:4rem_4rem]" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy-950 to-transparent" />

          <div className="relative mx-auto grid max-w-7xl min-w-0 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="grid min-w-0 gap-7 text-start">
              <div className="inline-flex w-fit max-w-full items-center gap-3 border border-white/12 bg-white/5 px-4 py-2 text-sm font-bold text-body-copy/80">
                <span aria-hidden="true" className="h-2.5 w-2.5 bg-red-600" />
                من نحن
              </div>

              <div className="grid min-w-0 gap-5">
                <h1 className="max-w-4xl break-words font-heading text-[2.05rem] font-bold leading-[1.58] text-white [text-wrap:balance] sm:text-[2.65rem] sm:leading-[1.5] lg:text-[3.65rem] lg:leading-[1.34]">
                  الأمانة ليست اسم معرض، بل طريقة تعامل قبل تسليم المفتاح
                </h1>
                <p className="max-w-2xl text-base leading-9 text-body-copy/74 md:text-lg md:leading-10">
                  نحن فريق سيارات يختار المخزون بعين العميل، لا بعين الإعلان. نراجع السيارة، نشرح قيمتها، ثم نساعد الزائر أن يعرف إن كانت تناسبه فعلًا قبل أن يقرر الزيارة.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {homepageData.stats.slice(0, 3).map((stat) => (
                  <div className="min-w-0 border-r-2 border-red-600 bg-white/[0.06] px-4 py-4 text-start" key={stat.label}>
                    <p className="font-heading text-3xl font-bold leading-none text-white" dir="ltr">
                      {stat.value.toLocaleString("en-US")}
                      {stat.suffix ?? ""}
                    </p>
                    <p className="mt-3 text-sm font-medium text-body-copy/62">{getStatLabel(stat.label)}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-bold text-white shadow-red-soft transition hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                  href="#timeline"
                >
                  شاهد قصة التطور
                  <ArrowDown aria-hidden="true" size={17} />
                </Link>
                <Link
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/12 bg-white/5 px-6 py-3 text-sm font-bold text-body-copy transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                  href={contactHref}
                  rel={whatsappHref !== "#" ? "noreferrer" : undefined}
                  target={whatsappHref !== "#" ? "_blank" : undefined}
                >
                  تحدث معنا
                </Link>
              </div>
            </div>

            <div className="grid min-w-0 gap-4 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
              <div className="relative min-h-[26rem] overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-3 shadow-glass-soft">
                <div className="relative h-full min-h-[24rem] overflow-hidden rounded-[1.45rem]">
                  <Image
                    alt="عملاء عرب يتسلمون مفاتيح السيارة في معرض الأمانة"
                    className="object-cover object-center"
                    fill
                    priority
                    sizes="(min-width: 1024px) 42vw, 100vw"
                    src="/people/arab-client-family.jpg"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(7,11,19,0.03)_0%,_rgba(7,11,19,0.72)_100%)]" />
                </div>

                <div className="absolute inset-x-6 bottom-6 grid gap-2 text-start">
                  <p className="text-sm font-bold text-red-500">تجربة مبنية على الثقة</p>
                  <h2 className="max-w-md font-heading text-2xl font-bold leading-[1.38] text-white">
                    العلاقة الجيدة تبدأ من شرح واضح، لا من ضغط سريع.
                  </h2>
                </div>
              </div>

              <div className="grid gap-3">
                {heroValues.map((item) => (
                  <article className="grid content-between rounded-[1.35rem] border border-white/10 bg-white/[0.06] p-5 text-start" key={item.label}>
                    <p className="text-sm font-bold text-red-500">{item.label}</p>
                    <p className="mt-6 font-heading text-xl font-bold leading-[1.6] text-white">{item.title}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#F8FAFC] px-4 py-14 text-navy-950 md:px-8 md:py-20" id="philosophy">
          <div className="mx-auto grid max-w-7xl min-w-0 gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
            <div className="grid min-w-0 gap-5 text-start lg:sticky lg:top-28">
              <p className="text-sm font-bold text-red-600">فلسفة العمل</p>
              <h2 className="break-words font-heading text-3xl font-bold leading-[1.5] [text-wrap:balance] sm:text-4xl md:text-5xl md:leading-[1.42]">
                لا نبيع اللمعة، نبيع الوضوح الذي يسبقها
              </h2>
              <p className="max-w-xl text-base leading-9 text-slate-600">
                في سوق السيارات، التفاصيل الصغيرة تصنع فرقًا كبيرًا. لذلك نعامل كل سيارة كملف مستقل: صورة، حالة، سعر، ومعلومة تساعد العميل أن يسأل السؤال الصحيح.
              </p>
            </div>

            <div className="grid min-w-0 gap-4 md:grid-cols-2">
              {workPrinciples.map((item, index) => {
                const Icon = item.icon;

                return (
                  <article
                    className={`grid gap-5 rounded-[1.4rem] bg-white p-5 shadow-[0_24px_60px_rgba(15,23,42,0.08)] ${
                      index % 2 ? "md:translate-y-8" : ""
                    }`}
                    key={item.title}
                  >
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-[1rem] bg-red-600/10 text-red-600">
                      <Icon aria-hidden="true" size={21} />
                    </span>
                    <div className="grid gap-3 text-start">
                      <h3 className="font-heading text-2xl font-bold leading-[1.45] text-navy-950">{item.title}</h3>
                      <p className="text-sm leading-8 text-slate-600">{item.description}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-navy-950 px-4 py-16 md:px-8 md:py-24" id="timeline">
          <div className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:linear-gradient(90deg,rgba(255,255,255,0.22)_1px,transparent_1px)] [background-size:5.5rem_100%]" />
          <div className="relative mx-auto grid max-w-7xl min-w-0 gap-10 lg:grid-cols-[0.82fr_1.18fr]">
            <div className="grid min-w-0 content-start gap-5 text-start">
              <p className="text-sm font-bold text-red-500">تطور الشركة</p>
              <h2 className="break-words font-heading text-3xl font-bold leading-[1.5] text-white [text-wrap:balance] sm:text-4xl md:text-5xl md:leading-[1.42]">
                كل مرحلة جعلت طريقة العرض أكثر وضوحًا
              </h2>
              <p className="max-w-md text-base leading-9 text-body-copy/72">
                لم نكبر بالكلام عن الثقة فقط، بل بتغيير طريقة اختيار السيارات، وطريقة شرحها، وطريقة متابعة العميل قبل وبعد المعاينة.
              </p>
            </div>

            <div className="relative grid min-w-0 gap-4">
              <div className="absolute bottom-0 right-5 top-0 hidden w-px bg-white/12 md:block" />
              {evolutionStages.map((stage, index) => (
                <article
                  className={`relative grid gap-4 rounded-[1.5rem] border border-white/10 bg-white/[0.055] p-5 text-start backdrop-blur transition duration-300 hover:bg-white/[0.08] md:mr-12 ${
                    index % 2 ? "md:ml-10" : ""
                  }`}
                  key={stage.signal}
                >
                  <span className="absolute -right-[3.28rem] top-6 hidden h-4 w-4 rounded-full border-4 border-navy-950 bg-red-600 md:block" />
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm font-bold text-red-500">{stage.phase}</p>
                    <span className="font-heading text-4xl font-bold text-white/12" dir="ltr">
                      {stage.signal}
                    </span>
                  </div>
                  <div className="grid gap-3">
                    <h3 className="font-heading text-2xl font-bold leading-[1.45] text-white">{stage.title}</h3>
                    <p className="text-sm leading-8 text-body-copy/70">{stage.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-4 py-16 text-navy-950 md:px-8 md:py-24">
          <div className="mx-auto grid max-w-7xl min-w-0 gap-10">
            <div className="grid min-w-0 gap-5 text-start md:grid-cols-[0.72fr_1fr] md:items-end">
              <div className="grid gap-3">
                <p className="text-sm font-bold text-red-600">عملاء نعتز بخدمتهم</p>
                <h2 className="break-words font-heading text-3xl font-bold leading-[1.5] sm:text-4xl md:text-5xl md:leading-[1.42]">
                  صور حقيقية الإحساس لتجربة عميل عربي داخل المعرض
                </h2>
              </div>
              <p className="max-w-2xl text-base leading-9 text-slate-600">
                نعمل مع شرائح مختلفة من العملاء، لذلك لا نعرض السيارات بطريقة واحدة. العائلة تحتاج لغة، وصاحب العمل يحتاج لغة، ومحبو الأداء يحتاجون تفاصيل أعمق.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {clientSegments.map((segment) => {
                const Icon = segment.icon;

                return (
                  <article className="overflow-hidden rounded-[1.45rem] bg-[#F8FAFC] text-start shadow-[0_18px_55px_rgba(15,23,42,0.08)]" key={segment.title}>
                    <div className="relative aspect-[4/5]">
                      <Image
                        alt={`عميل عربي من شريحة ${segment.title} في معرض الأمانة`}
                        className="object-cover"
                        fill
                        sizes="(min-width: 1280px) 24vw, (min-width: 768px) 48vw, 100vw"
                        src={segment.image}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/82 via-transparent to-transparent" />
                      <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-[0.9rem] bg-white text-navy-950">
                          <Icon aria-hidden="true" size={19} />
                        </span>
                        <span className="bg-red-600 px-3 py-1 text-xs font-bold text-white">{segment.detail}</span>
                      </div>
                    </div>
                    <div className="grid gap-3 p-5">
                      <h3 className="font-heading text-2xl font-bold leading-[1.45]">{segment.title}</h3>
                      <p className="text-sm leading-8 text-slate-600">{segment.description}</p>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="grid gap-3 rounded-[1.45rem] bg-navy-950 p-5 text-start text-white md:grid-cols-[0.8fr_1.2fr] md:items-center">
              <div className="flex -space-x-4 rtl:space-x-reverse">
                {heroCustomerProfiles.map((profile, index) => (
                  <div
                    className="relative h-16 w-16 overflow-hidden rounded-[1rem] border-2 border-navy-950 bg-white/10"
                    key={profile.name}
                    style={{ zIndex: 6 - index }}
                  >
                    <Image alt={`صورة ${profile.name}`} className="object-cover" fill sizes="64px" src={profile.image} />
                  </div>
                ))}
              </div>
              <p className="text-sm leading-8 text-body-copy/72">
                هذه الصور صممت خصيصًا لتعكس أجواء عملاء عرب داخل معرض سيارات حديث، بدل صور عامة لا تشبه طبيعة الجمهور المحلي.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[#F8FAFC] px-4 py-14 text-navy-950 md:px-8 md:py-20">
          <div className="mx-auto grid max-w-7xl min-w-0 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="relative min-w-0">
              <div className="overflow-hidden rounded-[2rem] bg-navy-950 p-3 shadow-[0_28px_80px_rgba(15,23,42,0.18)]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.45rem] sm:aspect-[5/4] lg:aspect-[4/5]">
                  <Image
                    alt="صورة مدير معرض الأمانة للسيارات"
                    className="object-cover object-center"
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    src={managerImage}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,_transparent_42%,_rgba(11,18,32,0.68)_100%)]" />
                </div>
              </div>

              <div className="absolute inset-x-6 bottom-6 grid gap-2 rounded-[1.2rem] border border-white/10 bg-navy-950/82 p-4 text-start text-white backdrop-blur">
                <p className="text-sm font-bold text-red-500">مدير المعرض</p>
                <p className="font-heading text-2xl font-bold leading-[1.45]">قرار هادئ قبل كل سيارة تدخل المخزون</p>
              </div>
            </div>

            <div className="grid min-w-0 gap-6 text-start">
              <p className="text-sm font-bold text-red-600">نبذة عن المدير</p>
              <h2 className="break-words font-heading text-3xl font-bold leading-[1.5] [text-wrap:balance] sm:text-4xl md:text-5xl md:leading-[1.42]">
                إدارة تقيس نجاح السيارة بوضوحها، لا بسرعة بيعها
              </h2>
              <p className="max-w-2xl text-base leading-9 text-slate-600">
                يقود مدير المعرض طريقة العمل من زاوية عملية: السيارة الجيدة لا تحتاج ضغطًا في البيع، بل تحتاج عرضًا صادقًا يوضح حالتها، ميزتها، وما إذا كانت مناسبة فعلًا للعميل.
              </p>

              <div className="grid gap-3">
                {managerPrinciples.map((principle) => (
                  <div className="flex items-start gap-3 border-b border-gray-200 pb-3" key={principle}>
                    <span className="mt-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-red-600 text-white">
                      <CheckCircle2 aria-hidden="true" size={16} />
                    </span>
                    <p className="text-sm leading-8 text-slate-700">{principle}</p>
                  </div>
                ))}
              </div>

              <div className="grid gap-4 rounded-[1.4rem] bg-white p-5 shadow-[0_22px_70px_rgba(15,23,42,0.08)] sm:grid-cols-3">
                {[
                  { label: "طريقة الإدارة", value: "اختيار قبل عرض" },
                  { label: "الأولوية", value: "وضوح الحالة" },
                  { label: "المعيار", value: "ثقة بعد الشراء" },
                ].map((item) => (
                  <div className="text-start" key={item.label}>
                    <p className="text-xs font-bold text-red-600">{item.label}</p>
                    <p className="mt-2 font-heading text-xl font-bold leading-[1.45] text-navy-950">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="overflow-hidden bg-navy-950 px-4 py-14 md:px-8 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-8">
            <div className="flex min-w-0 flex-wrap items-end justify-between gap-5 text-start">
              <div className="grid gap-3">
                <p className="text-sm font-bold text-red-500">ماركات يعرفها عملاؤنا</p>
                <h2 className="break-words font-heading text-3xl font-bold leading-[1.5] text-white md:text-5xl md:leading-[1.42]">
                  تنوع المخزون لا يعني فوضى في الاختيار
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-8 text-body-copy/68">
                نرتب الخيارات حسب الاستخدام، لا حسب الاسم فقط، حتى تصبح المقارنة أوضح بين السيارات الألمانية، الكهربائية، والكورية.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7">
              {brandHighlights.map((brand) => (
                <div className="grid min-h-28 place-items-center rounded-[1.2rem] border border-white/10 bg-white/[0.06] p-4" key={brand.name}>
                  <Image
                    alt={`شعار ${brand.name}`}
                    className="max-h-12 w-auto object-contain brightness-0 invert"
                    height={brand.height}
                    src={brand.logo}
                    width={brand.width}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[linear-gradient(135deg,_#101A2E_0%,_#0B1220_100%)] px-4 py-14 md:px-8 md:py-20">
          <div className="mx-auto grid max-w-7xl min-w-0 gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="grid min-w-0 gap-5 text-start">
              <p className="text-sm font-bold text-red-500">ابدأ من السؤال الصحيح</p>
              <h2 className="break-words font-heading text-3xl font-bold leading-[1.5] text-white [text-wrap:balance] sm:text-4xl md:text-5xl md:leading-[1.42]">
                أخبرنا كيف تقود، ونساعدك على تضييق الخيارات
              </h2>
              <p className="max-w-2xl text-base leading-9 text-body-copy/70">
                إذا كنت تبحث عن سيارة عائلية، كهربائية، فاخرة، أو سيارة يومية نظيفة، ابدأ برسالة قصيرة وسنوجهك للخيارات الأقرب.
              </p>
              <div className="grid gap-3 sm:flex sm:flex-wrap sm:items-center">
                <Link
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-bold text-white shadow-red-soft transition hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 sm:w-auto"
                  href={contactHref}
                  rel={whatsappHref !== "#" ? "noreferrer" : undefined}
                  target={whatsappHref !== "#" ? "_blank" : undefined}
                >
                  ابدأ عبر واتساب
                  <MessageCircle aria-hidden="true" size={18} />
                </Link>
                <Link
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-white/12 bg-white/5 px-6 py-3 text-sm font-bold text-body-copy transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 sm:w-auto"
                  href="/cars"
                >
                  شاهد السيارات
                  <ArrowUpRight aria-hidden="true" className="rtl:[transform:scaleX(-1)]" size={17} />
                </Link>
              </div>
            </div>

            <div className="grid gap-3">
              {contactCards.map((item) => {
                const Icon = item.icon;

                return (
                  <div className="flex items-start gap-4 rounded-[1.25rem] border border-white/10 bg-white/[0.06] p-5 text-start" key={item.label}>
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[0.95rem] bg-white/10 text-white">
                      <Icon aria-hidden="true" size={18} />
                    </span>
                    <div className="grid gap-1">
                      <p className="text-sm font-bold text-red-500">{item.label}</p>
                      <p className="text-sm leading-8 text-body-copy/72">{item.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
