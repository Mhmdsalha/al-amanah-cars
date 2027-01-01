const defaultMessage = "مرحباً، أريد الاستفسار عن سيارة من معرض الأمانة.";

export function createWhatsAppMessageLink(message: string) {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/[^\d]/g, "") ?? "";

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

// Without a configured number, WhatsApp opens with the message ready and lets the visitor pick a chat.
export function createWhatsAppLink(carTitle?: string) {
  const message = carTitle
    ? `مرحباً، أريد الاستفسار عن سيارة ${carTitle} من معرض الأمانة.`
    : defaultMessage;

  return createWhatsAppMessageLink(message);
}
