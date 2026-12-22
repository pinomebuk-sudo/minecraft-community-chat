import Result "mo:core/Result";
import Types "../types/chat";
import ChatLib "../lib/chat";

mixin (state : ChatLib.State) {
  /// Public: list the fixed public channels. Anonymous callers allowed.
  public query func listChannels() : async [Types.Channel] {
    ChatLib.listChannels()
  };

  /// Public: read a channel's message history, oldest first. Anonymous callers allowed.
  public query func getMessages(channel : Types.ChannelId, offset : Nat, limit : Nat) : async Result.Result<[Types.Message], Types.ChatError> {
    ChatLib.getMessages(state, channel, offset, limit)
  };

  /// Public: post a message to a channel. Any caller, including anonymous, may post.
  public shared func postMessage(channel : Types.ChannelId, displayName : Text, minecraftUsername : Text, text : Text) : async Result.Result<Types.Message, Types.ChatError> {
    ChatLib.postMessage(state, channel, displayName, minecraftUsername, text)
  };
};
