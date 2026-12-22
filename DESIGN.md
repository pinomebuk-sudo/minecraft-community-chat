# Design Brief

## Direction

Overworld Terminal — a dark, blocky Minecraft-inspired community chat: stone-slate surfaces, pixel bevels, grass-green and diamond-cyan accents, one screen.

## Tone

Retro voxel game UI executed with crisp restraint — hard 0px corners, pixel bevels, and mono labels make it feel like a Minecraft in-game menu, not a generic dark chat.

## Differentiation

Every surface is a pixel-bevelled block with hard offset shadows; channels read as inventory slots and the composer reads as a hotbar.

## Color Palette

| Token      | OKLCH           | Role                                  |
| ---------- | --------------- | ------------------------------------- |
| background | 0.16 0.012 250  | deep stone-slate page base            |
| foreground | 0.94 0.006 250  | primary light text                    |
| card       | 0.205 0.014 250 | chat + panel surfaces                 |
| primary    | 0.72 0.17 142   | grass-green buttons, active channel   |
| accent     | 0.78 0.11 205   | diamond-cyan usernames, highlights    |
| muted      | 0.26 0.014 250  | slots, chips, disabled composer       |

## Typography

- Display: Space Grotesk — app name, panel headings, channel title
- Body: DM Sans — message text, buttons, form labels
- Mono: JetBrains Mono — Minecraft usernames, section labels, timestamps
- Scale: app name `text-xl font-bold tracking-tight uppercase`, panel heading `text-sm font-bold uppercase tracking-widest`, label `text-xs font-semibold uppercase tracking-widest font-mono`, body `text-sm md:text-base`

## Elevation & Depth

Two levels only: flat page base and raised card/panel via `pixel-panel` inset bevels plus `shadow-blocky` (4px hard offset), no soft glows.

## Structural Zones

| Zone          | Background                    | Border                  | Notes                                             |
| ------------- | ----------------------------- | ----------------------- | ------------------------------------------------- |
| Header        | `bg-card` pixel-panel         | `border-b border-border`| app name + cube logo left, sign-in/out right      |
| Sidebar       | `bg-sidebar`                  | `border-r border-border`| CHANNELS label + 4 slot buttons, active green     |
| Chat list     | `bg-background` pixel-grid    | —                       | message rows on dividers, empty state centered    |
| Composer      | `bg-card` pixel-panel (hotbar)| `border-t border-border`| input + Send, or signed-out prompt                |
| Profile panel | `bg-card` pixel-panel         | `border border-border`  | display name + MC username, save + confirmation   |

## Spacing & Rhythm

Page padding `p-4 md:p-6`; panels `p-4`; message rows `py-3` separated by `border-b border-border/60`; slot buttons `px-3 py-2 gap-2`.

## Component Patterns

- Buttons: 0px radius, grass-green `bg-primary`, `pixel-bevel`, hover brightens + translate `-1px`, active channel uses green left bar + `bg-sidebar-accent`
- Cards: 0px radius, `bg-card`, `pixel-panel` + `shadow-blocky`
- Badges: square avatar block (`bg-primary/20 text-primary` initial) + mono cyan `@username` chip

## Motion

- Entrance: messages `animate-block-in` 0.18s ease-out
- Hover: channel slots and buttons brighten with `transition-smooth` 0.3s
- Decorative: none — pixel aesthetic stays static and crisp

## Exact Copy

- App name: `Overworld Chat` · signed-out header button: `Sign in` · signed-in: `Sign out`
- Channels label: `CHANNELS` · channels: `General`, `Builds`, `Redstone`, `Help`
- Chat heading: `# general` (active channel name, lowercase, prefixed `#`)
- Empty state: `No messages in #general yet.` + `Be the first to say hello.`
- Composer placeholder: `Message #general...` · button: `Send`
- Signed-out composer: `Sign in to post. Anyone can read the channels.` + button `Sign in to post`
- Profile heading: `Your Profile` · labels: `Display name`, `Minecraft username`
- Profile placeholders: `e.g. Alex`, `e.g. alex_builder` · button: `Save profile`
- Profile confirmation: `Saved` · signed-out profile: `Sign in to set your display name and Minecraft username.`
- Message row: display name, then mono `@minecraft_username`, then message text

## Constraints

- Exactly one screen; no routing or separate settings page
- Reading open to all; posting requires Internet Identity sign-in
- Dark theme only (no light toggle); 0px radius everywhere; no token color literals in components

## Signature Detail

The hotbar composer and inventory-slot channel rail — the two Minecraft UI metaphors that make the chat instantly recognizable.
