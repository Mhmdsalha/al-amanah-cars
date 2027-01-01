import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { createWhatsAppLink } from "@/lib/utils/whatsapp-link";

type WhatsAppButtonProps = {
  carTitle?: string;
  className?: string;
};

export function WhatsAppButton({ carTitle, className }: WhatsAppButtonProps) {
  const whatsappHref = createWhatsAppLink(carTitle);

  return (
    <a
      aria-label="تواصل عبر واتساب"
      className={cn(
        "fixed bottom-5 left-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-navy-950 shadow-2xl transition hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 motion-reduce:hover:scale-100",
        className,
      )}
      href={whatsappHref}
      rel="noreferrer"
      target="_blank"
    >
      <MessageCircle aria-hidden="true" size={26} />
    </a>
  );
}
