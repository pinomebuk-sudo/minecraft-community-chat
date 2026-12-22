import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import Expose "mo:caffeineai-oql/Expose";
import Entity "mo:caffeineai-oql/Entity";
import MapEntity "mo:caffeineai-oql/MapEntity";
import RecordValue "mo:caffeineai-oql/RecordValue";
import NatValue "mo:caffeineai-oql/NatValue";
import IntValue "mo:caffeineai-oql/IntValue";
import TextValue "mo:caffeineai-oql/TextValue";
import ChatLib "lib/chat";
import ChatApiMixin "mixins/chat-api";
import ApiDocMixin "mixins/api-doc";

actor {
  let accessControlState : AccessControl.AccessControlState;
  let chatState : ChatLib.State;

  include MixinAuthorization(accessControlState, null);
  include ChatApiMixin(chatState);
  include ApiDocMixin();

  include Expose({
    entities = [
      chatState.messages.toEntity("message", "Message", "id")
        .sample({
          id = 0;
          channel = "general";
          authorDisplayName = "";
          authorMinecraftUsername = "";
          text = "";
          createdAt = 0;
        })
        .public_()
        .build(),
    ];
  });
};
