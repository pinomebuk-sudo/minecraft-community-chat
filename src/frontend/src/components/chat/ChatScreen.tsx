import { ChannelRail } from "@/components/chat/ChannelRail";
import { ChatHeader } from "@/components/chat/ChatHeader";
import { Composer } from "@/components/chat/Composer";
import { MessageList } from "@/components/chat/MessageList";
import { ProfilePanel } from "@/components/profile/ProfilePanel";
import { useChannels, useMessages } from "@/hooks/use-chat";
import { useProfile } from "@/hooks/use-profile";
import { useEffect, useState } from "react";

const DEFAULT_CHANNEL_ID = "general";

export function ChatScreen() {
  const channelsQuery = useChannels();
  const channels = channelsQuery.data ?? [];
  const [activeId, setActiveId] = useState<string>(DEFAULT_CHANNEL_ID);
  const { profile, saveProfile } = useProfile();

  // Keep the selection valid once the channel list arrives.
  useEffect(() => {
    if (channels.length === 0) return;
    if (!channels.some((channel) => channel.id === activeId)) {
      setActiveId(channels[0].id);
    }
  }, [activeId, channels]);

  const activeChannel =
    channels.find((channel) => channel.id === activeId) ?? channels[0];
  const channelId = activeChannel?.id ?? DEFAULT_CHANNEL_ID;
  const channelName = activeChannel?.name ?? "General";

  const messagesQuery = useMessages(channelId);

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <ChatHeader profile={profile} />

      <main
        data-ocid="chat.page"
        className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-4 p-3 sm:p-4 md:p-6"
      >
        <div className="pixel-panel flex min-h-[72vh] flex-1 flex-col overflow-hidden border border-border bg-card shadow-blocky md:flex-row">
          <ChannelRail
            channels={channels}
            activeId={channelId}
            onSelect={setActiveId}
          />

          <div className="flex min-h-0 min-w-0 flex-1 flex-col">
            <MessageList
              channelName={channelName}
              messages={messagesQuery.data ?? []}
              isLoading={messagesQuery.isLoading}
              isError={messagesQuery.isError}
            />
            <Composer
              channelId={channelId}
              channelName={channelName}
              profile={profile}
              onSaveProfile={saveProfile}
            />
          </div>

          <div className="border-t border-border md:border-l md:border-t-0">
            <ProfilePanel profile={profile} onSaveProfile={saveProfile} />
          </div>
        </div>

        <footer className="pb-2 text-center font-mono text-[11px] text-muted-foreground">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noreferrer"
            className="text-accent underline-offset-2 hover:underline"
          >
            caffeine.ai
          </a>
        </footer>
      </main>
    </div>
  );
}
