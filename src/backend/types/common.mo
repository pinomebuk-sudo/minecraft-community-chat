module {
  /// Signed Int nanoseconds from `Time.now()`.
  public type Timestamp = Int;

  /// Monotonic message identifier.
  public type MessageId = Nat;

  /// Stable text id of a fixed public channel ("general", "builds", "redstone", "help").
  public type ChannelId = Text;
};
