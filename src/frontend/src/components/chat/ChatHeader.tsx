import type { PosterProfile } from "@/hooks/use-profile";

export function ChatHeader({ profile }: { profile: PosterProfile | null }) {
  return (
    <header
      data-ocid="app.header"
      className="pixel-panel flex items-center justify-between gap-3 border-b border-border bg-card px-4 py-3 md:px-6"
    >
      <div className="flex min-w-0 items-center gap-3">
        <span
          aria-hidden="true"
          className="pixel-bevel flex size-9 shrink-0 items-center justify-center border border-primary/50 bg-primary/20"
        >
          <span className="size-4 bg-primary shadow-[inset_-2px_-2px_0_0_oklch(var(--primary-foreground)/0.4)]" />
        </span>
        <div className="min-w-0">
          <h1 className="truncate font-display text-xl font-bold uppercase tracking-tight text-foreground">
            Overworld Chat
          </h1>
          <p className="hidden font-mono text-[11px] uppercase tracking-widest text-muted-foreground sm:block">
            Public channels · no sign-in
          </p>
        </div>
      </div>

      <div className="flex min-w-0 items-center gap-2">
        {profile ? (
          <span
            data-ocid="app.identity"
            className="flex min-w-0 items-center gap-2 border border-border bg-muted px-2 py-1"
          >
            <span aria-hidden="true" className="size-2 shrink-0 bg-primary" />
            <span className="truncate font-body text-xs font-semibold text-foreground">
              {profile.displayName}
            </span>
            <span className="hidden truncate font-mono text-xs text-accent sm:inline">
              @{profile.minecraftUsername}
            </span>
          </span>
        ) : (
          <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            Anonymous
          </span>
        )}
      </div>
    </header>
  );
}
