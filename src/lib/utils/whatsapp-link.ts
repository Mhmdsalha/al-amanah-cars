const defaultMessage = "مرحباً، أريد الاستفسار عن سيارة من معرض الأمانة.";

export function createWhatsAppLink(carTitle?: string) {
  const rawNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim();

  if (!rawNumber) {
    return "#";
  }

  const number = rawNumber.replace(/[^\d]/g, "");
  const message = carTitle
    ? `مرحباً، أريد الاستفسار عن سيارة ${carTitle} من معرض الأمانة.`
    : defaultMessage;

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
