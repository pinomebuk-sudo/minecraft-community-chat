import type { Channel, ChatError, Message } from "@/backend";
import { useAnonymousActor } from "@/hooks/use-anonymous-actor";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const MESSAGE_LIMIT = 100n;

export function useChannels() {
  const { actor, isFetching } = useAnonymousActor();
  return useQuery<Channel[]>({
    queryKey: ["channels"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listChannels();
    },
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}

export function useMessages(channelId: string) {
  const { actor, isFetching } = useAnonymousActor();
  return useQuery<Message[]>({
    queryKey: ["messages", channelId],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.getMessages(channelId, 0n, MESSAGE_LIMIT);
      if (result.__kind__ === "err") {
        throw new Error(chatErrorMessage(result.err));
      }
      return result.ok;
    },
    enabled: !!actor && !isFetching && channelId.length > 0,
    refetchInterval: 5_000,
    refetchIntervalInBackground: false,
  });
}

export interface PostMessageInput {
  channelId: string;
  displayName: string;
  minecraftUsername: string;
  text: string;
}

export function usePostMessage() {
  const { actor } = useAnonymousActor();
  const queryClient = useQueryClient();
  return useMutation<Message, Error, PostMessageInput>({
    mutationFn: async ({ channelId, displayName, minecraftUsername, text }) => {
      if (!actor) throw new Error("The chat is still connecting. Try again.");
      const result = await actor.postMessage(
        channelId,
        displayName,
        minecraftUsername,
        text,
      );
      if (result.__kind__ === "err") {
        throw new Error(chatErrorMessage(result.err));
      }
      return result.ok;
    },
    onSuccess: (_message, variables) => {
      void queryClient.invalidateQueries({
        queryKey: ["messages", variables.channelId],
      });
    },
  });
}

export function chatErrorMessage(error: ChatError): string {
  switch (error.__kind__) {
    case "emptyMessage":
      return "Write a message before sending.";
    case "messageTooLong":
      return `Messages can be at most ${error.messageTooLong.max} characters.`;
    case "unknownChannel":
      return "That channel no longer exists.";
    case "emptyDisplayName":
      return "Set a display name before posting.";
    case "displayNameTooLong":
      return `Display names can be at most ${error.displayNameTooLong.max} characters.`;
    case "emptyMinecraftUsername":
      return "Set your Minecraft username before posting.";
    case "minecraftUsernameTooLong":
      return `Minecraft usernames can be at most ${error.minecraftUsernameTooLong.max} characters.`;
    default:
      return "Something went wrong. Please try again.";
  }
}
