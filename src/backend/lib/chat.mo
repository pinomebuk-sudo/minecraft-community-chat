import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Result "mo:core/Result";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Types "../types/chat";

module {
  public type Channel = Types.Channel;
  public type Message = Types.Message;
  public type ChatError = Types.ChatError;

  /// Fixed public channels, in display order.
  let channels : [Channel] = [
    { id = "general"; name = "General" },
    { id = "builds"; name = "Builds" },
    { id = "redstone"; name = "Redstone" },
    { id = "help"; name = "Help" },
  ];

  /// Shared mutable state owned by the actor and passed in.
  public type State = {
    messages : Map.Map<Types.MessageId, Message>;
    var nextMessageId : Nat;
  };

  public func listChannels() : [Channel] {
    channels
  };

  public func findChannel(id : Types.ChannelId) : ?Channel {
    channels.find(func c = c.id == id)
  };

  /// Messages in a channel, oldest first, paginated by offset.
  public func getMessages(state : State, channel : Types.ChannelId, offset : Nat, limit : Nat) : Result.Result<[Message], ChatError> {
    switch (findChannel(channel)) {
      case null { #err(#unknownChannel(channel)) };
      case (?_) {
        let capped = if (limit == 0) {
          Types.Limits.defaultMessagePageSize;
        } else if (limit > Types.Limits.maxMessagePageSize) {
          Types.Limits.maxMessagePageSize;
        } else {
          limit;
        };
        let all = state.messages.values()
          .filter(func m = m.channel == channel)
          .toArray()
          .sort(func (a, b) = Nat.compare(a.id, b.id));
        let total = all.size();
        if (offset >= total) {
          #ok([]);
        } else {
          let end = Nat.min(offset + capped, total);
          #ok(all.sliceToArray(offset, end));
        };
      };
    };
  };

  /// Append a message to a channel. Any caller, including anonymous, may post.
  public func postMessage(state : State, channel : Types.ChannelId, displayName : Text, minecraftUsername : Text, text : Text) : Result.Result<Message, ChatError> {
    switch (findChannel(channel)) {
      case null { return #err(#unknownChannel(channel)) };
      case (?_) {};
    };
    let name = trimWhitespace(displayName);
    if (name.size() == 0) {
      return #err(#emptyDisplayName);
    };
    if (name.size() > Types.Limits.maxDisplayNameLength) {
      return #err(#displayNameTooLong({ max = Types.Limits.maxDisplayNameLength }));
    };
    let mc = trimWhitespace(minecraftUsername);
    if (mc.size() == 0) {
      return #err(#emptyMinecraftUsername);
    };
    if (mc.size() > Types.Limits.maxMinecraftUsernameLength) {
      return #err(#minecraftUsernameTooLong({ max = Types.Limits.maxMinecraftUsernameLength }));
    };
    let trimmed = trimWhitespace(text);
    if (trimmed.size() == 0) {
      return #err(#emptyMessage);
    };
    if (trimmed.size() > Types.Limits.maxMessageLength) {
      return #err(#messageTooLong({ max = Types.Limits.maxMessageLength }));
    };
    let id = state.nextMessageId;
    state.nextMessageId := id + 1;
    let message : Message = {
      id;
      channel;
      authorDisplayName = name;
      authorMinecraftUsername = mc;
      text = trimmed;
      createdAt = Time.now();
    };
    state.messages.add(id, message);
    #ok(message);
  };

  /// Trim leading and trailing ASCII whitespace without relying on Text.trim.
  func trimWhitespace(t : Text) : Text {
    let chars = t.chars().toArray();
    let n = chars.size();
    var start = 0;
    while (start < n and isWhitespace(chars[start])) {
      start += 1;
    };
    var end = n;
    while (end > start and isWhitespace(chars[end - 1])) {
      end -= 1;
    };
    if (start == 0 and end == n) {
      t;
    } else {
      Text.fromIter(chars.sliceToArray(start, end).values());
    };
  };

  func isWhitespace(c : Char) : Bool {
    let code = c.toNat32();
    code == 32 or code == 9 or code == 10 or code == 13;
  };
};
