import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { usePostMessage } from "@/hooks/use-chat";
import type { PosterProfile } from "@/hooks/use-profile";
import { useState } from "react";

export function Composer({
  channelId,
  channelName,
  profile,
  onSaveProfile,
}: {
  channelId: string;
  channelName: string;
  profile: PosterProfile | null;
  onSaveProfile: (next: PosterProfile) => void;
}) {
  const slug = channelName.toLowerCase();
  const [text, setText] = useState("");
  const [showNameForm, setShowNameForm] = useState(false);
  const [displayName, setDisplayName] = useState(profile?.displayName ?? "");
  const [minecraftUsername, setMinecraftUsername] = useState(
    profile?.minecraftUsername ?? "",
  );
  const postMessage = usePostMessage();

  const trimmed = text.trim();
  const hasProfile = !!profile;
  const canSend = hasProfile && trimmed.length > 0 && !postMessage.isPending;

  const nameDraftValid =
    displayName.trim().length > 0 && minecraftUsername.trim().length > 0;

  function handleSaveName(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!nameDraftValid) return;
    onSaveProfile({ displayName, minecraftUsername });
    setShowNameForm(false);
  }

  return (
    <div
      data-ocid="composer.panel"
      className="pixel-panel flex flex-col gap-2 border-t border-border bg-card p-3 sm:p-4"
    >
      {!hasProfile && (
        <div
          data-ocid="composer.name_prompt"
          className="flex flex-col gap-2 border border-warning/50 bg-warning/10 p-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="font-body text-sm text-foreground">
            Set your name before posting — pick a display name and Minecraft
            username.
          </p>
          <Button
            type="button"
            data-ocid="composer.set_name_button"
            onClick={() => setShowNameForm((open) => !open)}
            className="pixel-bevel h-9 shrink-0 rounded-none border border-primary/60 bg-primary px-4 font-body text-xs font-bold uppercase tracking-wide text-primary-foreground transition-smooth hover:-translate-y-px hover:brightness-110"
          >
            {showNameForm ? "Close" : "Set your name"}
          </Button>
        </div>
      )}

      {showNameForm && (
        <form
          data-ocid="composer.name_form"
          onSubmit={handleSaveName}
          className="flex flex-col gap-2 border border-border bg-background p-3"
        >
          <div className="grid gap-2 sm:grid-cols-2">
            <div className="flex flex-col gap-1">
              <label
                htmlFor="composer-display-name"
                className="font-mono text-[11px] font-semibold uppercase tracking-widest text-muted-foreground"
              >
                Display name
              </label>
              <Input
                id="composer-display-name"
                data-ocid="composer.display_name_input"
                value={displayName}
                onChange={(event) => setDisplayName(event.target.value)}
                placeholder="e.g. Alex"
                autoComplete="off"
                maxLength={40}
                className="pixel-bevel h-9 rounded-none border-border bg-background font-body text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-0"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label
                htmlFor="composer-minecraft-username"
                className="font-mono text-[11px] font-semibold uppercase tracking-widest text-muted-foreground"
              >
                Minecraft username
              </label>
              <Input
                id="composer-minecraft-username"
                data-ocid="composer.minecraft_username_input"
                value={minecraftUsername}
                onChange={(event) => setMinecraftUsername(event.target.value)}
                placeholder="e.g. alex_builder"
                autoComplete="off"
                maxLength={16}
                className="pixel-bevel h-9 rounded-none border-border bg-background font-body text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-0"
              />
            </div>
          </div>
          <div className="flex items-center justify-end gap-2">
            <Button
              type="submit"
              data-ocid="composer.save_name_button"
              disabled={!nameDraftValid}
              className="pixel-bevel h-9 rounded-none border border-primary/60 bg-primary px-4 font-body text-xs font-bold uppercase tracking-wide text-primary-foreground transition-smooth hover:-translate-y-px hover:brightness-110 disabled:translate-y-0 disabled:brightness-100"
            >
              Save name
            </Button>
          </div>
        </form>
      )}

      <form
        className="flex items-center gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          if (!canSend || !profile) return;
          const captured = trimmed;
          setText("");
          postMessage.mutate(
            {
              channelId,
              displayName: profile.displayName,
              minecraftUsername: profile.minecraftUsername,
              text: captured,
            },
            {
              onError: () => {
                setText((current) => (current === "" ? captured : current));
              },
            },
          );
        }}
      >
        <label htmlFor="composer-input" className="sr-only">
          Message #{slug}
        </label>
        <Input
          id="composer-input"
          data-ocid="composer.input"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder={
            hasProfile
              ? `Message #${slug}...`
              : "Set your name to start chatting"
          }
          autoComplete="off"
          maxLength={2000}
          className="pixel-bevel h-10 rounded-none border-border bg-background font-body text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-0"
        />
        <Button
          type="submit"
          data-ocid="composer.send_button"
          disabled={!canSend}
          className="pixel-bevel h-10 shrink-0 rounded-none border border-primary/60 bg-primary px-5 font-body text-sm font-bold uppercase tracking-wide text-primary-foreground transition-smooth hover:-translate-y-px hover:brightness-110 disabled:translate-y-0 disabled:brightness-100"
        >
          {postMessage.isPending ? "Sending…" : "Send"}
        </Button>
      </form>

      {!hasProfile && (
        <p
          data-ocid="composer.name_required_state"
          className="font-body text-xs text-warning"
        >
          Add your display name and Minecraft username to send messages.
        </p>
      )}
      {postMessage.isError && (
        <p
          role="alert"
          data-ocid="composer.error_state"
          className="font-body text-xs text-destructive"
        >
          {postMessage.error.message}
        </p>
      )}
    </div>
  );
}
