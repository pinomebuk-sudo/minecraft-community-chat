import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { PosterProfile } from "@/hooks/use-profile";
import { useState } from "react";

const FIELD_CLASS =
  "pixel-bevel h-9 rounded-none border-border bg-background font-body text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-0";

export function ProfilePanel({
  profile,
  onSaveProfile,
}: {
  profile: PosterProfile | null;
  onSaveProfile: (next: PosterProfile) => void;
}) {
  const [displayName, setDisplayName] = useState(profile?.displayName ?? "");
  const [minecraftUsername, setMinecraftUsername] = useState(
    profile?.minecraftUsername ?? "",
  );
  const [saved, setSaved] = useState(false);

  const valid =
    displayName.trim().length > 0 && minecraftUsername.trim().length > 0;

  return (
    <aside
      aria-label="Your profile"
      data-ocid="profile.panel"
      className="pixel-panel flex w-full shrink-0 flex-col gap-3 bg-card p-4 md:w-64"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-display text-sm font-bold uppercase tracking-widest text-foreground">
          Your Profile
        </h2>
        <span
          aria-hidden="true"
          className="size-2.5 bg-accent shadow-[inset_-1px_-1px_0_0_oklch(var(--accent-foreground)/0.5)]"
        />
      </div>

      <p className="font-body text-xs text-muted-foreground">
        Saved in this browser. Shown next to every message you post.
      </p>

      <form
        className="flex flex-col gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          if (!valid) return;
          onSaveProfile({ displayName, minecraftUsername });
          setSaved(true);
        }}
      >
        <div className="flex flex-col gap-1.5">
          <Label
            htmlFor="profile-display-name"
            className="font-mono text-[11px] font-semibold uppercase tracking-widest text-muted-foreground"
          >
            Display name
          </Label>
          <Input
            id="profile-display-name"
            data-ocid="profile.display_name_input"
            value={displayName}
            onChange={(event) => {
              setDisplayName(event.target.value);
              setSaved(false);
            }}
            placeholder="e.g. Alex"
            autoComplete="off"
            maxLength={40}
            className={FIELD_CLASS}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label
            htmlFor="profile-minecraft-username"
            className="font-mono text-[11px] font-semibold uppercase tracking-widest text-muted-foreground"
          >
            Minecraft username
          </Label>
          <Input
            id="profile-minecraft-username"
            data-ocid="profile.minecraft_username_input"
            value={minecraftUsername}
            onChange={(event) => {
              setMinecraftUsername(event.target.value);
              setSaved(false);
            }}
            placeholder="e.g. alex_builder"
            autoComplete="off"
            maxLength={16}
            className={FIELD_CLASS}
          />
        </div>

        <Button
          type="submit"
          data-ocid="profile.save_button"
          disabled={!valid}
          className="pixel-bevel h-10 w-full rounded-none border border-primary/60 bg-primary font-body text-sm font-bold uppercase tracking-wide text-primary-foreground transition-smooth hover:-translate-y-px hover:brightness-110 disabled:translate-y-0 disabled:brightness-100"
        >
          Save profile
        </Button>

        {!valid && (
          <p
            data-ocid="profile.validation_state"
            className="font-body text-xs text-warning"
          >
            Fill in both fields to save your name.
          </p>
        )}
        {saved && valid && (
          <p
            data-ocid="profile.success_state"
            className="font-mono text-xs font-semibold uppercase tracking-widest text-primary"
          >
            Saved
          </p>
        )}
      </form>
    </aside>
  );
}
