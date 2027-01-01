"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { MessageCircle, RotateCcw, SendHorizontal, X } from "lucide-react";
import { type ChatCar, type ChatResponse, maxHistoryTurns, maxMessageLength } from "@/lib/chat/types";
import { cn } from "@/lib/utils/cn";
import { formatPrice } from "@/lib/utils/format-price";
import { createWhatsAppLink } from "@/lib/utils/whatsapp-link";

type ChatMessage = {
  cars: ChatCar[];
  role: "assistant" | "user";
  text: string;
};

type ChatPanelProps = {
  isOpen: boolean;
  onClosed: () => void;
  onOpenChange: (isOpen: boolean) => void;
};

const suggestions = ["شو عندكم أقل من 45 ألف؟", "بدي سيارة كهربائية", "سيارة عائلية واسعة", "وين المعرض ومتى الدوام؟"];

const errorMessages: Record<string, string> = {
  busy: "المساعد مشغول الآن. جرّب بعد دقيقة، أو اسألنا على واتساب.",
  region: "المساعد غير متاح في بلدك. اسألنا على واتساب.",
  unavailable: "المساعد غير متاح الآن. اسألنا على واتساب.",
};
const defaultErrorMessage = "ما وصل الرد. جرّب مرة ثانية، أو اسألنا على واتساب.";

const iconButtonClassName =
  "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-500";

async function requestReply(messages: ChatMessage[], currentCarId?: string): Promise<ChatResponse> {
  const response = await fetch("/api/chat", {
    body: JSON.stringify({
      currentCarId,
      messages: messages
        .slice(-maxHistoryTurns)
        .map(({ cars, role, text }) => ({ carIds: cars.map((car) => car.id), role, text })),
    }),
    headers: { "Content-Type": "application/json" },
    method: "POST",
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(errorMessages[data.error] ?? defaultErrorMessage);
  }

  return data;
}

function ChatCarCard({ car, onSelect }: { car: ChatCar; onSelect: () => void }) {
  return (
    <Link
      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-navy-950 p-2 transition hover:border-white/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-500"
      href={`/cars/${car.id}`}
      onClick={onSelect}
    >
      <span className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-navy-800">
        {car.image ? <Image alt="" className="object-cover" fill sizes="96px" src={car.image} /> : null}
      </span>
      <span className="grid min-w-0 gap-0.5">
        <span className="truncate text-sm font-bold text-white">{car.title}</span>
        <span className="truncate text-xs text-body-copy/75">
          {car.year} · {car.mileage.toLocaleString("en-US")} كم · {car.fuelType}
        </span>
        <span className="text-sm font-bold text-red-500">
          <span dir="ltr">{formatPrice(car.price)}</span>
        </span>
      </span>
    </Link>
  );
}

export function ChatPanel({ isOpen, onClosed, onOpenChange }: ChatPanelProps) {
  const pathname = usePathname();
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const conversationRef = useRef(0);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [isWaiting, setIsWaiting] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  // The panel covers the whole screen on phones, so the page behind it must not be reachable there.
  const [isPhone] = useState(() => window.matchMedia("(max-width: 767px)").matches);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [error, isOpen, isWaiting, messages]);

  async function fetchReply(conversation: ChatMessage[]) {
    const conversationId = conversationRef.current;

    setError("");
    setIsWaiting(true);

    try {
      const carId = pathname.match(/^\/cars\/([^/]+)$/)?.[1];
      const { cars, reply } = await requestReply(conversation, carId && decodeURIComponent(carId));

      if (conversationId === conversationRef.current) {
        setMessages([...conversation, { cars, role: "assistant", text: reply }]);
      }
    } catch (caughtError) {
      if (conversationId === conversationRef.current) {
        const isKnown = caughtError instanceof Error && Object.values(errorMessages).includes(caughtError.message);

        setError(isKnown ? caughtError.message : defaultErrorMessage);
      }
    } finally {
      if (conversationId === conversationRef.current) {
        setIsWaiting(false);
      }
    }
  }

  function send(text: string) {
    const trimmedText = text.trim();

    if (!trimmedText || isWaiting) {
      return;
    }

    // After a failed reply the last message is unanswered, so the new one joins it.
    const conversation: ChatMessage[] = [...messages, { cars: [], role: "user", text: trimmedText }];

    setDraft("");
    setMessages(conversation);
    inputRef.current?.focus();
    void fetchReply(conversation);
  }

  function startOver() {
    conversationRef.current += 1;
    setDraft("");
    setError("");
    setIsWaiting(false);
    setMessages([]);
    inputRef.current?.focus();
  }

  return (
    <Dialog.Root modal={isPhone} onOpenChange={onOpenChange} open={isOpen}>
      <Dialog.Portal>
        <Dialog.Content
          className="fixed inset-0 z-[60] flex h-dvh flex-col overflow-hidden bg-navy-900 text-body-copy shadow-2xl outline-none md:inset-auto md:bottom-5 md:left-5 md:h-[min(40rem,calc(100dvh-2.5rem))] md:w-[24rem] md:rounded-3xl md:border md:border-white/15"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            onClosed();
          }}
          onInteractOutside={(event) => event.preventDefault()}
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            inputRef.current?.focus();
          }}
        >
          <div className="flex items-center gap-1 border-b border-white/10 bg-navy-950 py-2 pe-2 ps-4">
            <Dialog.Title className="me-auto font-heading text-lg font-bold text-white">مساعد المعرض</Dialog.Title>
            {messages.length ? (
              <button aria-label="محادثة جديدة" className={iconButtonClassName} onClick={startOver} type="button">
                <RotateCcw aria-hidden="true" size={19} />
              </button>
            ) : null}
            <a
              aria-label="تواصل عبر واتساب"
              className={cn(iconButtonClassName, "text-[#25D366]")}
              href={createWhatsAppLink()}
              rel="noreferrer"
              target="_blank"
            >
              <MessageCircle aria-hidden="true" size={21} />
            </a>
            <Dialog.Close aria-label="إغلاق المحادثة" className={iconButtonClassName}>
              <X aria-hidden="true" size={21} />
            </Dialog.Close>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain p-4">
            <div aria-live="polite" className="grid gap-3" role="log">
              <p className="w-fit max-w-[88%] rounded-2xl bg-navy-800 px-4 py-3 text-sm leading-7 text-white">
                أهلًا! احكيلي ميزانيتك أو نوع السيارة اللي بدك ياها، وبقترح عليك من السيارات الموجودة بالمعرض.
              </p>

              {messages.map((message, index) => (
                <div className="grid gap-2" key={index}>
                  <p
                    className={cn(
                      "w-fit max-w-[88%] whitespace-pre-line break-words rounded-2xl px-4 py-3 text-sm leading-7 text-white",
                      message.role === "user" ? "ms-auto bg-red-600" : "bg-navy-800",
                    )}
                    dir="auto"
                  >
                    <span className="sr-only">{message.role === "user" ? "أنت: " : "المساعد: "}</span>
                    {message.text}
                  </p>
                  {message.cars.map((car) => (
                    <ChatCarCard
                      car={car}
                      key={car.id}
                      onSelect={() => {
                        if (isPhone) {
                          onOpenChange(false);
                        }
                      }}
                    />
                  ))}
                </div>
              ))}

              {isWaiting ? (
                <p className="w-fit rounded-2xl bg-navy-800 px-4 py-3 text-sm text-body-copy/80 motion-safe:animate-pulse">
                  لحظة، بدوّر لك...
                </p>
              ) : null}

              {error ? (
                <div className="grid gap-1 rounded-2xl border border-red-500/50 px-4 py-3 text-sm leading-7 text-white">
                  <p>{error}</p>
                  <div className="flex flex-wrap gap-x-5 font-bold">
                    <button
                      className="min-h-11 underline underline-offset-4"
                      onClick={() => void fetchReply(messages)}
                      type="button"
                    >
                      إعادة المحاولة
                    </button>
                    <a
                      className="inline-flex min-h-11 items-center underline underline-offset-4"
                      href={createWhatsAppLink()}
                      rel="noreferrer"
                      target="_blank"
                    >
                      افتح واتساب
                    </a>
                  </div>
                </div>
              ) : null}
            </div>

            {messages.length ? null : (
              <div className="mt-4 flex flex-wrap gap-2">
                {suggestions.map((suggestion) => (
                  <button
                    className="min-h-11 rounded-full border border-white/20 px-4 text-sm font-bold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-500"
                    key={suggestion}
                    onClick={() => send(suggestion)}
                    type="button"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            className="grid gap-2 border-t border-white/10 bg-navy-950 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3"
            onSubmit={(event: FormEvent) => {
              event.preventDefault();
              send(draft);
            }}
          >
            <div className="flex items-center gap-2">
              <input
                aria-label="اكتب سؤالك"
                autoComplete="off"
                className="min-h-12 w-full min-w-0 rounded-full border border-white/20 bg-navy-900 px-4 text-base text-white outline-none placeholder:text-body-copy/65 focus-visible:ring-2 focus-visible:ring-red-500"
                enterKeyHint="send"
                maxLength={maxMessageLength}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="اكتب سؤالك"
                ref={inputRef}
                value={draft}
              />
              <button
                aria-label="إرسال"
                className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-600 text-white transition hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 disabled:opacity-50"
                disabled={isWaiting || !draft.trim()}
                type="submit"
              >
                <SendHorizontal aria-hidden="true" className="rtl:[transform:scaleX(-1)]" size={20} />
              </button>
            </div>
            <Dialog.Description className="px-1 text-xs leading-5 text-body-copy/75">
              ردود آلية وقد تخطئ، ولعمر 18 سنة فأكثر. تُرسل رسائلك إلى Google وقد تستخدمها لتحسين خدماتها، فلا تكتب
              معلومات شخصية.
            </Dialog.Description>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
