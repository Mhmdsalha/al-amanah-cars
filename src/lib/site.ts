import { createWhatsAppLink } from "@/lib/utils/whatsapp-link";

function normalizePhone(value: string) {
  return value.replace(/[^\d+]/g, "");
}

// Vercel sets the production domain on every deployment, previews included.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "al-amanah-cars.vercel.app";

export const siteName = "معرض الأمانة للسيارات";
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "") || `https://${productionHost}`;

// Placeholder contact details for the demo. Jordan has no 070 mobile prefix, so the number reaches nobody.
const phone =
  process.env.NEXT_PUBLIC_SHOWROOM_PHONE?.trim() ||
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() ||
  "+962 7 0000 0000";

export const showroomInfo = {
  address: process.env.NEXT_PUBLIC_SHOWROOM_ADDRESS?.trim() || "شارع المعارض، عمّان، الأردن",
  hours:
    process.env.NEXT_PUBLIC_SHOWROOM_HOURS?.trim() || "السبت - الخميس، 9:00 صباحًا حتى 7:00 مساءً",
  // Directional isolates keep the number readable inside right-to-left text.
  phoneDisplay: `\u2066${phone}\u2069`,
  phoneHref: `tel:${normalizePhone(phone)}`,
  socialLinks: [
    {
      href: process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim() || "https://www.instagram.com/",
      key: "instagram",
      label: "إنستغرام",
    },
    {
      href: process.env.NEXT_PUBLIC_FACEBOOK_URL?.trim() || "https://www.facebook.com/",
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
