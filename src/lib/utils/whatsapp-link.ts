const defaultMessage = "مرحباً، أريد الاستفسار عن سيارة من معرض الأمانة.";

// Without a configured number, WhatsApp opens with the message ready and lets the visitor pick a chat.
export function createWhatsAppLink(carTitle?: string) {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/[^\d]/g, "") ?? "";
  const message = carTitle
    ? `مرحباً، أريد الاستفسار عن سيارة ${carTitle} من معرض الأمانة.`
    : defaultMessage;

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
