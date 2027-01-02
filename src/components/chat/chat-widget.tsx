"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Bot } from "lucide-react";

const ChatPanel = dynamic(() => import("./chat-panel").then((module) => module.ChatPanel), { ssr: false });

export function ChatWidget() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [wasOpened, setWasOpened] = useState(false);
  const isStaffPage = /^\/(dashboard|login)(\/|$)/.test(usePathname());

  if (isStaffPage) {
    return null;
  }

  return (
    <>
      <button
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-label="اسأل مساعد المعرض"
        className="fixed bottom-[5.75rem] left-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-red-600 text-white shadow-2xl transition hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 motion-reduce:hover:scale-100"
        onClick={() => {
          setWasOpened(true);
          setIsOpen(true);
        }}
        ref={buttonRef}
        type="button"
      >
        <Bot aria-hidden="true" size={26} />
      </button>
      {wasOpened ? (
        <ChatPanel isOpen={isOpen} onClosed={() => buttonRef.current?.focus()} onOpenChange={setIsOpen} />
      ) : null}
    </>
  );
}
