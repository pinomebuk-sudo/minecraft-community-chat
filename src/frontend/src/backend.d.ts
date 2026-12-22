import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Cell {
    value: Value;
    name: string;
}
export interface Channel {
    id: ChannelId;
    name: string;
}
export type ChannelId = string;
export type ChatError = {
    __kind__: "emptyMinecraftUsername";
    emptyMinecraftUsername: null;
} | {
    __kind__: "messageTooLong";
    messageTooLong: {
        max: bigint;
    };
} | {
    __kind__: "unknownChannel";
    unknownChannel: ChannelId;
} | {
    __kind__: "minecraftUsernameTooLong";
    minecraftUsernameTooLong: {
        max: bigint;
    };
} | {
    __kind__: "displayNameTooLong";
    displayNameTooLong: {
        max: bigint;
    };
} | {
    __kind__: "emptyDisplayName";
    emptyDisplayName: null;
} | {
    __kind__: "emptyMessage";
    emptyMessage: null;
};
export type Error_ = {
    __kind__: "FrontendOriginsNotConfigured";
    FrontendOriginsNotConfigured: null;
} | {
    __kind__: "MixedSsoSources";
    MixedSsoSources: {
        otherKeys: Array<string>;
        ssoKeys: Array<string>;
    };
} | {
    __kind__: "Stale";
    Stale: {
        ageNs: bigint;
    };
} | {
    __kind__: "MalformedCandid";
    MalformedCandid: null;
} | {
    __kind__: "AmbiguousAttribute";
    AmbiguousAttribute: {
        field: string;
        sources: Array<string>;
    };
} | {
    __kind__: "NoAttributes";
    NoAttributes: null;
} | {
    __kind__: "UnknownNonce";
    UnknownNonce: null;
} | {
    __kind__: "UntrustedSsoSource";
    UntrustedSsoSource: {
        domain: string;
    };
} | {
    __kind__: "MissingField";
    MissingField: string;
} | {
    __kind__: "FrontendOriginMismatch";
    FrontendOriginMismatch: {
        got: string;
        expected: Array<string>;
    };
};
export interface Message {
    id: MessageId;
    createdAt: Timestamp;
    text: string;
    authorMinecraftUsername: string;
    channel: ChannelId;
    authorDisplayName: string;
}
export type MessageId = bigint;
export type Result = {
    __kind__: "ok";
    ok: Message;
} | {
    __kind__: "err";
    err: ChatError;
};
export type Result_1 = {
    __kind__: "ok";
    ok: Array<Message>;
} | {
    __kind__: "err";
    err: ChatError;
};
export type Result_2 = {
    __kind__: "ok";
    ok: null;
} | {
    __kind__: "err";
    err: Error_;
};
export interface Result__1 {
    hasMore: boolean;
    rows: Array<Array<Cell>>;
}
export type Timestamp = bigint;
export type Value = {
    __kind__: "int";
    int: bigint;
} | {
    __kind__: "nat";
    nat: bigint;
} | {
    __kind__: "float";
    float: number;
} | {
    __kind__: "bool";
    bool: boolean;
} | {
    __kind__: "null";
    null: null;
} | {
    __kind__: "text";
    text: string;
};
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    execute(qJson: string): Promise<Result__1>;
    getApiDoc(): Promise<string>;
    getCallerUserRole(): Promise<UserRole>;
    /**
     * / Public: read a channel's message history, oldest first. Anonymous callers allowed.
     */
    getMessages(channel: ChannelId, offset: bigint, limit: bigint): Promise<Result_1>;
    isCallerAdmin(): Promise<boolean>;
    /**
     * / Public: list the fixed public channels. Anonymous callers allowed.
     */
    listChannels(): Promise<Array<Channel>>;
    /**
     * / Public: post a message to a channel. Any caller, including anonymous, may post.
     */
    postMessage(channel: ChannelId, displayName: string, minecraftUsername: string, text: string): Promise<Result>;
    schema(): Promise<string>;
}
