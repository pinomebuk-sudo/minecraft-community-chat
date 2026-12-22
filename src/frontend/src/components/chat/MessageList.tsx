import type { Message } from "@/backend";
import { MessageRow } from "./MessageRow";

export function MessageList({
  channelName,
  messages,
  isLoading,
  isError,
}: {
  channelName: string;
  messages: Message[];
  isLoading: boolean;
  isError: boolean;
}) {
  const slug = channelName.toLowerCase();
  return (
    <section
      aria-label={`${channelName} messages`}
      data-ocid="chat.panel"
      className="flex min-h-0 flex-1 flex-col"
    >
      <header className="flex items-center gap-2 border-b border-border bg-card px-4 py-3">
        <span aria-hidden="true" className="font-mono text-lg text-primary">
          #
        </span>
        <h2
          data-ocid="chat.heading"
          className="font-display text-lg font-bold tracking-tight text-foreground"
        >
          {slug}
        </h2>
        <span className="ml-auto font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
          Live · 5s
        </span>
      </header>

      <div className="pixel-grid min-h-0 flex-1 overflow-y-auto px-4">
        {isLoading ? (
          <output
            data-ocid="chat.loading_state"
            className="flex h-full items-center justify-center font-mono text-xs uppercase tracking-widest text-muted-foreground"
          >
            Loading messages…
          </output>
        ) : isError ? (
          <p
            data-ocid="chat.error_state"
            className="flex h-full items-center justify-center px-4 text-center font-body text-sm text-destructive"
          >
            Could not load this channel. Please try again.
          </p>
        ) : messages.length === 0 ? (
          <div
            data-ocid="chat.empty_state"
            className="flex h-full flex-col items-center justify-center gap-2 px-4 text-center"
          >
            <span
              aria-hidden="true"
              className="pixel-bevel mb-1 flex size-12 items-center justify-center border border-border bg-muted font-mono text-xl text-muted-foreground"
            >
              #
            </span>
            <p className="font-display text-base font-bold text-foreground">
              No messages yet
            </p>
            <p className="font-body text-sm text-muted-foreground">
              Be the first to say hello in #{slug}.
            </p>
          </div>
        ) : (
          <ul data-ocid="messages.list" className="flex flex-col">
            {messages.map((message, index) => (
              <MessageRow
                key={message.id.toString()}
                message={message}
                index={index}
              />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
