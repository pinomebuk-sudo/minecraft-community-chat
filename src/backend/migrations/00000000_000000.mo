import AccessControl "mo:caffeineai-authorization/access-control";
import Map "mo:core/Map";
import Nat "mo:core/Nat";

module {
  type Timestamp = Int;
  type MessageId = Nat;
  type ChannelId = Text;

  type Message = {
    id : MessageId;
    channel : ChannelId;
    authorDisplayName : Text;
    authorMinecraftUsername : Text;
    text : Text;
    createdAt : Timestamp;
  };

  type ChatState = {
    messages : Map.Map<MessageId, Message>;
    var nextMessageId : Nat;
  };

  public type OldActor = {};
  public type NewActor = {
    accessControlState : AccessControl.AccessControlState;
    chatState : ChatState;
  };

  public func migration(_ : OldActor) : NewActor {
    {
      accessControlState = AccessControl.initState();
      chatState = {
        messages = Map.empty();
        var nextMessageId = 0;
      };
    };
  };
};
