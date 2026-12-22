# Project Guidance

## User Preferences

- Dark, blocky Minecraft-inspired visual style with pixel bevels, hard shadows, grass-green actions and diamond-cyan usernames.
- Dark, blocky Minecraft-inspired visual style with pixel-style accents
- No sign-in: anyone can read and post in the chat
- Live updates use periodic refresh, not WebSockets.

## Accepted Requirements

[Filled after each deployed build — what the user asked for and the build delivered]

## Verified Commands

- **typecheck**: `pnpm typecheck`
- **fix**: `pnpm fix`
- **build**: `pnpm build`

## Learnings

- OQL .ownedBy("field") requires that field to exist on the exposed record; a Map<Principal, T> keyed by principal needs an explicit id field on T or the canister traps at init with 'owner field is not a field of'.
- Text.trim takes a Pattern (#char/#text/#predicate); manual whitespace trimming via Char.toNat32 avoids escape/predicate pitfalls.
- Passing a fresh { messages; profiles; var nextMessageId } record to a mixin desyncs the counter; declare one shared State actor field instead.
- Message author name/username are snapshotted at post time so later profile edits do not rewrite history.
- useMessages polls with TanStack Query refetchInterval 5s for live updates instead of WebSockets.
- Anonymous chat: postMessage(channelId, displayName, minecraftUsername, text) is a public shared func with no caller check; author name and Minecraft username are snapshotted onto the stored message at post time.
- Poster profile lives in browser localStorage under key overworld-chat.profile as { displayName, minecraftUsername }; the backend keeps no per-caller profile.
- Per-channel isolation comes from queryKey ['messages', channelId] plus a backend filter on m.channel.
- Periodic refresh uses TanStack Query refetchInterval 5000 on the messages query; keep composer input state local so typing survives refetch.
- Enhanced Migration: with no live version, edit the single pending migrations/00000000_000000.mo in place instead of adding a second file.
- OQL toEntity auto-derive needs RecordValue plus per-field value modules imported in main.mo; dropping a Principal field means removing PrincipalValue and the caller-scoped entity.
- Anonymous apps must not use useActor from @caffeineai/core-infrastructure: it requires InternetIdentityProvider and throws, blanking the page. Use createActorWithConfig(createActor) memoized in a module-level singleton instead.
- Per-channel message isolation needs both a queryKey including the channel id and a backend channel filter; refetchInterval (5s) drives live updates without WebSockets.
- Local e2e checks should assert text the app shows after the step that causes it; checking a message in a channel before posting it there fails the first recording.
