import type { Channel } from "@/backend";
import { cn } from "@/lib/utils";

export function ChannelRail({
  channels,
  activeId,
  onSelect,
}: {
  channels: Channel[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <nav
      aria-label="Channels"
      data-ocid="channels.panel"
      className="flex w-full shrink-0 flex-col gap-3 border-b border-border bg-sidebar p-3 sm:p-4 md:w-52 md:border-b-0 md:border-r"
    >
      <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        Channels
      </h2>
      <ul className="flex flex-row gap-2 overflow-x-auto pb-1 md:flex-col md:overflow-visible md:pb-0">
        {channels.map((channel, index) => {
          const active = channel.id === activeId;
          return (
            <li key={channel.id} className="shrink-0 md:shrink">
              <button
                type="button"
                data-ocid={`channels.item.${index + 1}`}
                aria-current={active ? "page" : undefined}
                onClick={() => onSelect(channel.id)}
                className={cn(
                  "pixel-bevel flex w-full items-center gap-2 border px-3 py-2 text-left font-body text-sm font-medium transition-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  active
                    ? "border-primary/60 bg-sidebar-accent text-foreground shadow-[inset_3px_0_0_0_oklch(var(--primary))]"
                    : "border-border bg-muted text-muted-foreground hover:-translate-y-px hover:bg-secondary hover:text-foreground",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-2.5 shrink-0",
                    active ? "bg-primary" : "bg-border",
                  )}
                />
                <span className="truncate">{channel.name}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
