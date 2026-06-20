import { createWhatsAppLink } from "@/lib/utils/whatsapp-link";

function normalizePhone(value?: string) {
  if (!value) {
    return "";
  }

  return value.replace(/[^\d+]/g, "");
}

const fallbackPhone = process.env.NEXT_PUBLIC_SHOWROOM_PHONE?.trim() || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "";

export const showroomInfo = {
  address:
    process.env.NEXT_PUBLIC_SHOWROOM_ADDRESS?.trim() || "يُضاف عنوان المعرض هنا بعد اعتماد بيانات التواصل النهائية.",
  hours:
    process.env.NEXT_PUBLIC_SHOWROOM_HOURS?.trim() || "السبت - الخميس، 9:00 صباحًا حتى 7:00 مساءً",
  phoneDisplay: fallbackPhone || "يُضاف رقم المعرض هنا",
  phoneHref: normalizePhone(fallbackPhone) ? `tel:${normalizePhone(fallbackPhone)}` : undefined,
  socialLinks: [
    {
      href: process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim(),
      key: "instagram",
      label: "إنستغرام",
    },
    {
      href: process.env.NEXT_PUBLIC_FACEBOOK_URL?.trim(),
      key: "facebook",
      label: "فيسبوك",
    },
    {
      href: createWhatsAppLink(),
      key: "whatsapp",
      label: "واتساب",
    },
  ],
};
