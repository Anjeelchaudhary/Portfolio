"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const suggestedQuestions = [
  "What is Anjeel studying?",
  "What technologies does Anjeel use?",
  "Where is Anjeel based?",
];

export function ProfileChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [question, setQuestion] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const conversationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    conversationRef.current?.scrollTo({
      top: conversationRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isSending]);

  async function sendQuestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const content = question.trim();
    if (!content || isSending) return;

    const nextMessages = [...messages, { role: "user" as const, content }];
    setMessages(nextMessages);
    setQuestion("");
    setError("");
    setIsSending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages.slice(-8) }),
      });
      const result: unknown = await response.json();

      if (!response.ok) {
        const message =
          typeof result === "object" &&
          result !== null &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : "The assistant could not answer right now. Please try again.";
        throw new Error(message);
      }

      const answer =
        typeof result !== "object" ||
        result === null ||
        !("answer" in result) ||
        typeof result.answer !== "string"
          ? null
          : result.answer;
      if (answer === null) {
        throw new Error("The assistant returned an invalid response. Please try again.");
      }

      setMessages((current) => [...current, { role: "assistant", content: answer }]);
    } catch (sendError) {
      setError(
        sendError instanceof Error
          ? sendError.message
          : "The assistant could not answer right now. Please try again.",
      );
    } finally {
      setIsSending(false);
    }
  }

  function startSuggestedQuestion(value: string) {
    setQuestion(value);
    inputRef.current?.focus();
  }

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {isOpen && (
        <section
          aria-label="Ask about Anjeel"
          className="flex h-[min(34rem,calc(100dvh-6.5rem))] w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-xl border border-ink/20 bg-[#fffaf0] shadow-[0_12px_40px_rgba(58,47,47,0.25)]"
          style={{ backgroundImage: "var(--paper-grain)" }}
        >
          <header className="flex items-start justify-between gap-3 border-b border-ink/15 bg-note-yellow/90 px-4 py-3">
            <div>
              <p className="font-heading text-sm font-bold text-ink">Ask about Anjeel</p>
              <p className="mt-0.5 font-hand text-base text-ink-soft">
                Answers based on this portfolio
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="rounded-full px-2 text-xl leading-7 text-ink-soft hover:bg-ink/5 hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
            >
              ×
            </button>
          </header>

          <div
            ref={conversationRef}
            className="flex-1 space-y-3 overflow-y-auto px-3 py-4"
            aria-live="polite"
          >
            <div className="mr-6 rounded-lg border border-ink/10 bg-white/80 px-3 py-2 text-sm leading-relaxed text-ink">
              This section is under maintenance under Anjeel and will activate this feature soon.
            </div>
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`max-w-[88%] whitespace-pre-wrap break-words rounded-lg px-3 py-2 text-sm leading-relaxed ${
                  message.role === "user"
                    ? "ml-auto bg-teal/15 text-ink"
                    : "mr-auto border border-ink/10 bg-white/80 text-ink"
                }`}
              >
                {message.content}
              </div>
            ))}
            {isSending && (
              <p className="mr-auto rounded-lg bg-white/80 px-3 py-2 text-sm text-ink-soft">
                Thinking…
              </p>
            )}
            {error && (
              <p role="alert" className="rounded-lg bg-note-pink px-3 py-2 text-sm text-ink">
                {error}
              </p>
            )}
            {messages.length === 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {suggestedQuestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => startSuggestedQuestion(suggestion)}
                    className="rounded-full border border-teal/30 bg-white/70 px-2.5 py-1 text-left text-xs text-teal-deep hover:bg-note-green focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form onSubmit={sendQuestion} className="flex gap-2 border-t border-ink/15 p-3">
            <label htmlFor="profile-chat-question" className="sr-only">
              Your question
            </label>
            <input
              ref={inputRef}
              id="profile-chat-question"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              maxLength={800}
              placeholder="Ask a question…"
              disabled={isSending}
              className="min-w-0 flex-1 rounded-md border border-ink/20 bg-white/80 px-3 py-2 text-sm text-ink outline-none placeholder:text-ink-soft/70 focus:border-teal focus:ring-2 focus:ring-teal/20 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isSending || !question.trim()}
              className="rounded-md bg-teal px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close profile chat" : "Ask about Anjeel"}
        className="flex items-center gap-2 rounded-full border border-ink/20 bg-note-yellow px-4 py-3 font-heading text-sm font-semibold text-ink shadow-[0_4px_14px_rgba(58,47,47,0.2)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <span aria-hidden="true">✦</span>
        {isOpen ? "Close chat" : "Ask about me"}
      </button>
    </div>
  );
}
