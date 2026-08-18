"use client";

export interface ConversationSummary {
  id: string;
  title: string;
  updatedAt: string;
}

interface Props {
  conversations: ConversationSummary[];
  activeConversationId: string | null;
  onSelect: (id: string) => void;
  onNewChat: () => void;
  userEmail: string;
  onSignOut: () => Promise<void>;
}

export default function ConversationSidebar({
  conversations,
  activeConversationId,
  onSelect,
  onNewChat,
  userEmail,
  onSignOut,
}: Props) {
  return (
    <div className="w-64 shrink-0 h-screen border-r border-border flex flex-col bg-surface">
      <div className="p-4 border-b border-border">
        <h1 className="text-base font-semibold text-foreground flex items-center gap-1.5">
          <span className="text-accent">✨</span> Creator Content Agent
        </h1>
      </div>

      <div className="p-3">
        <button
          type="button"
          onClick={onNewChat}
          className="w-full rounded-lg bg-brand text-white text-sm font-medium py-2 hover:bg-brand-hover"
        >
          + New chat
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-2 pb-2 space-y-1">
        {conversations.length === 0 && (
          <p className="text-xs text-muted px-2 py-4 text-center">No conversations yet</p>
        )}
        {conversations.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => onSelect(c.id)}
            className={`w-full text-left rounded-lg px-3 py-2 text-sm truncate transition ${
              c.id === activeConversationId
                ? "bg-background border border-brand text-foreground"
                : "text-muted hover:bg-background"
            }`}
            title={c.title}
          >
            {c.title}
          </button>
        ))}
      </div>

      <div className="p-3 border-t border-border">
        <p className="text-xs text-muted truncate mb-2">{userEmail}</p>
        <form action={onSignOut}>
          <button type="submit" className="text-xs text-muted hover:text-brand hover:underline">
            Sign out
          </button>
        </form>
      </div>
    </div>
  );
}
