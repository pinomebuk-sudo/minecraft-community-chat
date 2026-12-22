import { useCallback, useState } from "react";

export interface PosterProfile {
  displayName: string;
  minecraftUsername: string;
}

const STORAGE_KEY = "overworld-chat.profile";

function readStoredProfile(): PosterProfile | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return null;
    const record = parsed as Record<string, unknown>;
    const displayName =
      typeof record.displayName === "string" ? record.displayName.trim() : "";
    const minecraftUsername =
      typeof record.minecraftUsername === "string"
        ? record.minecraftUsername.trim()
        : "";
    if (!displayName || !minecraftUsername) return null;
    return { displayName, minecraftUsername };
  } catch {
    return null;
  }
}

export function useProfile() {
  const [profile, setProfile] = useState<PosterProfile | null>(() =>
    readStoredProfile(),
  );

  const saveProfile = useCallback((next: PosterProfile) => {
    const cleaned: PosterProfile = {
      displayName: next.displayName.trim(),
      minecraftUsername: next.minecraftUsername.trim(),
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cleaned));
    } catch {
      // Storage may be unavailable (private mode); keep the in-memory value.
    }
    setProfile(cleaned);
  }, []);

  return { profile, saveProfile };
}
