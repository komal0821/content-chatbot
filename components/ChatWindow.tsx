"use client";

import { useEffect, useRef, useState } from "react";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import ConversationSidebar, { type ConversationSummary } from "./ConversationSidebar";

interface Message {
  role: "user" | "assistant";
  content: string;
  photoUrl?: string | null;
}

interface Props {
  userEmail: string;
  onSignOut: () => Promise<void>;
}

export default function ChatWindow({ userEmail, onSignOut }: Props) {
  const [conversations, setConversations] = useState<ConversationSummary[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  async function loadConversations(): Promise<ConversationSummary[]> {
    const res = await fetch("/api/conversations");
    if (!res.ok) return [];
    const data = await res.json();
    setConversations(data.conversations);
    return data.conversations;
  }

  async function loadMessagesFor(conversationId: string) {
    const res = await fetch(`/api/messages?conversationId=${conversationId}`);
    if (!res.ok) return;
    const data = await res.json();
    setMessages(
      data.messages.map((m: { role: "user" | "assistant"; content: string; photoFileId: string | null }) => ({
        role: m.role,
        content: m.content,
        photoUrl: m.photoFileId ? `/api/photos/${m.photoFileId}` : null,
      }))
    );
  }

  useEffect(() => {
    async function init() {
      const list = await loadConversations();
      if (list.length > 0) {
        setActiveConversationId(list[0].id);
        await loadMessagesFor(list[0].id);
      }
      setLoadingHistory(false);
    }
    init();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function handleSelectConversation(id: string) {
    if (id === activeConversationId) return;
    setActiveConversationId(id);
    setLoadingHistory(true);
    await loadMessagesFor(id);
    setLoadingHistory(false);
  }

  function handleNewChat() {
    setActiveConversationId(null);
    setMessages([]);
    setError(null);
  }

  async function handleSend(text: string, niche: string, photo: File | null) {
    setError(null);
    const localPreviewUrl = photo ? URL.createObjectURL(photo) : null;

    setMessages((prev) => [
      ...prev,
      { role: "user", content: text || "(shared a photo)", photoUrl: localPreviewUrl },
      { role: "assistant", content: "" },
    ]);
    setSending(true);

    try {
      const formData = new FormData();
      formData.append("message", text);
      formData.append("niche", niche);
      if (photo) formData.append("photo", photo);
      if (activeConversationId) formData.append("conversationId", activeConversationId);

      const res = await fetch("/api/chat", { method: "POST", body: formData });
      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? `Request failed (${res.status})`);
      }

      const returnedConversationId = res.headers.get("X-Conversation-Id");
      const isNewConversation = returnedConversationId && returnedConversationId !== activeConversationId;
      if (returnedConversationId && isNewConversation) {
        setActiveConversationId(returnedConversationId);
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let assistantText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        assistantText += decoder.decode(value, { stream: true });
        const textSoFar = assistantText;
        setMessages((prev) => {
          const next = [...prev];
          next[next.length - 1] = { role: "assistant", content: textSoFar };
          return next;
        });
      }

      await loadConversations();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setMessages((prev) => prev.slice(0, -1));
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="flex h-screen w-screen bg-background overflow-hidden">
      <ConversationSidebar
        conversations={conversations}
        activeConversationId={activeConversationId}
        onSelect={handleSelectConversation}
        onNewChat={handleNewChat}
        userEmail={userEmail}
        onSignOut={onSignOut}
      />
      <div className="flex flex-col flex-1 min-w-0 h-screen">
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-3xl mx-auto p-6 space-y-3">
            {loadingHistory && <p className="text-sm text-muted">Loading conversation...</p>}
            {!loadingHistory && messages.length === 0 && (
              <p className="text-sm text-muted">
                Attach a photo or describe your content idea to get started.
              </p>
            )}
            {messages.map((m, i) => (
              <ChatMessage key={i} role={m.role} content={m.content} photoUrl={m.photoUrl} />
            ))}
            <div ref={bottomRef} />
          </div>
        </div>
        {error && <p className="text-sm text-red-600 max-w-3xl mx-auto w-full px-6 pb-2">{error}</p>}
        <ChatInput onSend={handleSend} disabled={sending} />
      </div>
    </div>
  );
}
