import type { Message } from "@/backend";

function initialOf(name: string): string {
  const trimmed = name.trim();
  return trimmed.length > 0 ? trimmed.charAt(0).toUpperCase() : "?";
}

function formatTime(timestamp: bigint): string {
  const date = new Date(Number(timestamp / 1_000_000n));
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function MessageRow({
  message,
  index,
}: {
  message: Message;
  index: number;
}) {
  const displayName = message.authorDisplayName || "Anonymous player";
  const username = message.authorMinecraftUsername;
  return (
    <li
      data-ocid={`messages.item.${index + 1}`}
      className="flex animate-block-in gap-3 border-b border-border/60 py-3"
    >
      <span
        aria-hidden="true"
        className="pixel-bevel flex size-9 shrink-0 items-center justify-center border border-border bg-primary/20 font-display text-sm font-bold text-primary"
      >
        {initialOf(displayName)}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="font-body text-sm font-semibold text-foreground">
            {displayName}
          </span>
          {username && (
            <span className="font-mono text-xs text-accent">@{username}</span>
          )}
          <time className="ml-auto font-mono text-[11px] text-muted-foreground">
            {formatTime(message.createdAt)}
          </time>
        </div>
        <p className="mt-1 break-words font-body text-sm text-foreground/90 md:text-base">
          {message.text}
        </p>
      </div>
    </li>
  );
}
