import { useCallback } from "react";
import { useSettings } from "@/contexts/SettingsContext";
import { memberAnnouncementText } from "@/lib/memberAnnouncementTexts";

/** Translator for the member-announcement screens (see src/lib/memberAnnouncementTexts.ts). */
export function useMemberAnnouncementT() {
  const { settings } = useSettings();
  const t = useCallback(
    (key: string, vars?: Record<string, string | number>) => memberAnnouncementText(settings.language, key, vars),
    [settings.language],
  );
  return { t, language: settings.language };
}
