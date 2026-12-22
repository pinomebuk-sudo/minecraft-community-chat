import Common "common";

module {
  public type Timestamp = Common.Timestamp;
  public type MessageId = Common.MessageId;
  public type ChannelId = Common.ChannelId;

  /// A fixed public channel. Ids are stable text values; labels are display names.
  public type Channel = {
    id : ChannelId;
    name : Text;
  };

  /// A chat message as returned to clients.
  ///
  /// Author identity is supplied per message by the poster (no sign-in): the
  /// display name and Minecraft username are snapshotted at post time and never
  /// rewritten by later edits. `createdAt` is signed Int nanoseconds from
  /// `Time.now()`.
  public type Message = {
    id : MessageId;
    channel : ChannelId;
    authorDisplayName : Text;
    authorMinecraftUsername : Text;
    text : Text;
    createdAt : Timestamp;
  };

  /// Caller-visible failures for anonymous posting.
  ///
  /// There is no `#notAuthenticated` path: any caller, including anonymous, may
  /// post. `#invalidMinecraftUsername` is retained for compatibility but is not
  /// produced by the current validation (only emptiness and length are checked).
  public type ChatError = {
    #unknownChannel : ChannelId;
    #emptyMessage;
    #messageTooLong : { max : Nat };
    #emptyDisplayName;
    #displayNameTooLong : { max : Nat };
    #emptyMinecraftUsername;
    #minecraftUsernameTooLong : { max : Nat };
  };

  /// Validation limits enforced by the implementation.
  public module Limits {
    public let maxMessageLength : Nat = 1000;
    public let maxDisplayNameLength : Nat = 32;
    public let maxMinecraftUsernameLength : Nat = 16;
    public let defaultMessagePageSize : Nat = 50;
    public let maxMessagePageSize : Nat = 200;
  };
};
