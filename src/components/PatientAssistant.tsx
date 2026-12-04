"use client";

import { useState, useRef, useEffect, useCallback } from "react";

interface Message {
  id: string;
  sender: "assistant" | "user";
  text: string;
  isError?: boolean;
}

const SUGGESTED_QUESTIONS = [
  "What services does Healora offer?",
  "How can I book an appointment?",
  "Where is the clinic located?",
  "What should I expect during my visit?",
  "How can I speak with someone at the clinic?",
];

const WELCOME_MESSAGE: Message = {
  id: "welcome",
  sender: "assistant",
  text: "Hello! Welcome to Healora. I'm your virtual clinic assistant. I can help with our medical services, doctors, opening hours, or how to request an appointment. How can I help you today?",
};

const MAX_INPUT_LENGTH = 1000;

function renderInlineMarkdown(text: string, onAnchorClick?: () => void) {
  const tokenRegex = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }

    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      const isHash = href.startsWith("#");
      return (
        <a
          key={idx}
          href={href}
          onClick={isHash ? onAnchorClick : undefined}
          className="font-semibold text-[#006878] underline hover:opacity-80"
        >
          {label}
        </a>
      );
    }

    return <span key={idx}>{part}</span>;
  });
}

function renderMessageContent(text: string, onAnchorClick?: () => void) {
  const lines = text.split("\n");
  return (
    <div className="flex flex-col gap-1.5">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) {
          return <div key={idx} className="h-1" />;
        }
        const bulletMatch = trimmed.match(/^[-*]\s+(.+)$/);
        if (bulletMatch) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#006878] shrink-0" />
              <span>{renderInlineMarkdown(bulletMatch[1], onAnchorClick)}</span>
            </div>
          );
        }
        return <p key={idx}>{renderInlineMarkdown(trimmed, onAnchorClick)}</p>;
      })}
    </div>
  );
}

export function PatientAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const feedRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const inFlightRef = useRef(false);

  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || isTyping || inFlightRef.current) return;

      inFlightRef.current = true;
      const userMsg: Message = {
        id: `user-${Date.now()}`,
        sender: "user",
        text: trimmed,
      };

      const nextMessages = [...messages, userMsg];
      setMessages(nextMessages);
      setInputValue("");
      setIsTyping(true);

      const apiHistory = nextMessages
        .filter((m) => !m.isError)
        .map((m) => ({
          role: m.sender,
          content: m.text,
        }));

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: apiHistory }),
        });

        const data = (await res.json().catch(() => ({}))) as {
          reply?: string;
          error?: string;
        };

        if (!res.ok || !data.reply) {
          throw new Error(
            data.error ||
              "I'm unable to respond right now. Please try again or contact clinic reception."
          );
        }

        const replyMsg: Message = {
          id: `assistant-${Date.now()}`,
          sender: "assistant",
          text: data.reply,
        };
        setMessages((prev) => [...prev, replyMsg]);
      } catch (err) {
        const errorText =
          err instanceof Error
            ? err.message
            : "Something went wrong. Please contact Healora reception via the Contact section.";

        setMessages((prev) => [
          ...prev,
          {
            id: `error-${Date.now()}`,
            sender: "assistant",
            text: errorText,
            isError: true,
          },
        ]);
      } finally {
        setIsTyping(false);
        inFlightRef.current = false;
      }
    },
    [isTyping, messages]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(inputValue);
  };

  return (
    <div
      className={
        isOpen
          ? "fixed inset-0 sm:inset-auto sm:bottom-6 sm:right-6 z-50 flex items-end justify-end"
          : "fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50"
      }
    >
      {!isOpen ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open Healora Assistant"
          className="animate-assistant-entrance inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#17243B] text-[#FFFFFF] shadow-lg border border-[#FFFFFF]/10 hover:bg-[#1E2E4A] hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8739D4] focus-visible:ring-offset-2 transition-all duration-200"
        >
          <span className="w-7 h-7 rounded-full bg-[#8739D4] flex items-center justify-center text-[#FFFFFF]">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              chat_bubble
            </span>
          </span>
          <span className="font-label text-[14px] font-semibold">
            Healora Assistant
          </span>
        </button>
      ) : (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Healora Assistant"
          className="w-full h-[100dvh] sm:w-[390px] sm:h-[580px] sm:max-h-[calc(100vh-3rem)] bg-[#FFFFFF] border-0 sm:border sm:border-[#E8EDF3] rounded-none sm:rounded-xl shadow-xl flex flex-col overflow-hidden transition-opacity duration-200"
        >
          {/* Header */}
          <div className="bg-[#17243B] text-[#FFFFFF] px-4 py-3.5 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-[#8739D4] flex items-center justify-center text-[#FFFFFF] shrink-0">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  support_agent
                </span>
              </span>
              <div>
                <h2 className="font-label text-[14px] font-semibold leading-tight">
                  Healora Assistant
                </h2>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#12BBD6]"
                    aria-hidden="true"
                  />
                  <span className="font-body text-[11px] text-[#CBD5E1]">
                    Virtual clinic assistant
                  </span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close Healora Assistant"
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#CBD5E1] hover:text-[#FFFFFF] hover:bg-[#FFFFFF]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12BBD6] transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          {/* Emergency Disclaimer */}
          <div className="bg-[#FFF8EB] border-b border-[#E8EDF3] px-4 py-2 text-[12px] font-body text-[#7A4F01] shrink-0">
            For medical emergencies, seek immediate local emergency medical attention.
          </div>

          {/* Conversation Feed */}
          <div
            ref={feedRef}
            aria-live="polite"
            className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 bg-[#F7FAFC]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-lg px-3.5 py-2.5 font-body text-[14px] leading-[21px] break-words ${
                    msg.sender === "user"
                      ? "bg-[#17243B] text-[#FFFFFF] whitespace-pre-wrap"
                      : msg.isError
                      ? "bg-[#FFEDEA] text-[#690005] border border-[#BA1A1A]/20 whitespace-pre-wrap"
                      : "bg-[#FFFFFF] text-[#17243B] border border-[#E8EDF3]"
                  }`}
                >
                  {msg.sender === "assistant" && !msg.isError
                    ? renderMessageContent(msg.text, () => setIsOpen(false))
                    : msg.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start" aria-label="Healora Assistant is typing">
                <div className="bg-[#FFFFFF] border border-[#E8EDF3] rounded-lg px-3.5 py-2.5 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8739D4] animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8739D4] animate-bounce [animation-delay:150ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8739D4] animate-bounce [animation-delay:300ms]" />
                </div>
              </div>
            )}

            {/* Suggested Questions */}
            {messages.length <= 1 && !isTyping && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => void sendMessage(q)}
                    className="text-left px-3 py-1.5 rounded-full bg-[#F4EDFC] text-[#17243B] border border-[#8739D4]/20 font-label text-[12px] font-medium hover:border-[#8739D4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8739D4] transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Human Assistance Bar */}
          <div className="px-4 py-2 bg-[#FFFFFF] border-t border-[#E8EDF3] flex items-center justify-between text-[12px] font-body text-[#525F78] shrink-0">
            <span>Need human assistance?</span>
            <div className="flex items-center gap-3">
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="font-label font-semibold text-[#006878] hover:underline"
              >
                Contact Clinic
              </a>
              <a
                href="#appointments"
                onClick={() => setIsOpen(false)}
                className="font-label font-semibold text-[#8739D4] hover:underline"
              >
                Request Visit
              </a>
            </div>
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-[#FFFFFF] border-t border-[#E8EDF3] flex items-center gap-2 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              maxLength={MAX_INPUT_LENGTH}
              placeholder="Ask about services, hours, or booking..."
              aria-label="Ask Healora Assistant"
              className="flex-1 min-w-0 px-3 py-2 rounded border border-[#E8EDF3] font-body text-[14px] text-[#17243B] focus:outline-none focus:ring-2 focus:ring-[#8739D4]"
            />
            <button
              type="submit"
              aria-label="Send message"
              disabled={!inputValue.trim() || isTyping}
              className="w-9 h-9 rounded-full bg-[#12BBD6] text-[#17243B] flex items-center justify-center shrink-0 hover:opacity-90 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8739D4] transition-opacity"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                send
              </span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
