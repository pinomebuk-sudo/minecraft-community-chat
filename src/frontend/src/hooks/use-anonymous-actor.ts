import { createActor } from "@/backend";
import { createActorWithConfig } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";

type ChatActor = ReturnType<typeof createActor>;

// The chat is fully anonymous: no Internet Identity, no sign-in. We build the
// actor straight from the generated bindgen wrapper via the config-loading path
// (env.json / CANISTER_ID_BACKEND) and memoize it in a module-level singleton so
// every React Query hook shares one connection.
let actorPromise: Promise<ChatActor> | null = null;

function getAnonymousActor(): Promise<ChatActor> {
  if (!actorPromise) {
    actorPromise = createActorWithConfig(createActor);
  }
  return actorPromise;
}

export function useAnonymousActor() {
  const actorQuery = useQuery({
    queryKey: ["anonymous-actor"],
    queryFn: getAnonymousActor,
    staleTime: Number.POSITIVE_INFINITY,
    gcTime: Number.POSITIVE_INFINITY,
    retry: 1,
  });

  return {
    actor: actorQuery.data ?? null,
    isFetching: actorQuery.isFetching,
  };
}
