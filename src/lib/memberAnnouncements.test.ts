import { describe, expect, it } from "vitest";
import { ClientError } from "graphql-request";
import {
  ANNOUNCEMENT_ERROR_CODES,
  announcementErrorCode,
  announcementErrorKey,
  parseIso,
  sendsLeft,
} from "./memberAnnouncements";
import { MEMBER_ANNOUNCEMENT_TEXTS, memberAnnouncementText } from "./memberAnnouncementTexts";

const err = (code?: string) =>
  new ClientError({ status: 200, errors: [{ message: "x", extensions: code ? { code } : {} }] } as never, {
    query: "q",
  });

describe("announcementErrorCode / Key", () => {
  it("recognises every contract code", () => {
    for (const c of ANNOUNCEMENT_ERROR_CODES) {
      expect(announcementErrorCode(err(c))).toBe(c);
      expect(announcementErrorKey(err(c))).toBe(`errors.${c}`);
    }
  });
  it("falls back to the generic message for unknown / missing codes and non-GraphQL errors", () => {
    expect(announcementErrorKey(err("SOMETHING_ELSE"))).toBe("errors.GENERIC");
    expect(announcementErrorKey(err())).toBe("errors.GENERIC");
    expect(announcementErrorKey(new Error("boom"))).toBe("errors.GENERIC");
  });
});

describe("quota helpers", () => {
  it("never reports negative sends", () => {
    expect(sendsLeft({ limit: 5, used: 2 })).toBe(3);
    expect(sendsLeft({ limit: 5, used: 7 })).toBe(0);
  });
  it("parses ISO timestamps defensively", () => {
    expect(parseIso("2026-12-04T10:00:00Z")?.getUTCHours()).toBe(10);
    expect(parseIso("nope")).toBeNull();
    expect(parseIso(null)).toBeNull();
  });
});

describe("texts", () => {
  const langs = Object.keys(MEMBER_ANNOUNCEMENT_TEXTS) as (keyof typeof MEMBER_ANNOUNCEMENT_TEXTS)[];
  it("covers all five console languages with identical keys and an entry per error code", () => {
    expect(langs.sort()).toEqual(["de", "en", "es", "fr", "it"]);
    const base = Object.keys(MEMBER_ANNOUNCEMENT_TEXTS.en).sort();
    for (const l of langs) {
      expect(Object.keys(MEMBER_ANNOUNCEMENT_TEXTS[l]).sort(), l).toEqual(base);
      for (const c of ANNOUNCEMENT_ERROR_CODES) expect(MEMBER_ANNOUNCEMENT_TEXTS[l][`errors.${c}`], `${l} ${c}`).toBeTruthy();
    }
  });
  it("non-English languages are really translated", () => {
    for (const l of ["de", "fr", "es", "it"] as const) {
      expect(MEMBER_ANNOUNCEMENT_TEXTS[l].button, l).not.toBe(MEMBER_ANNOUNCEMENT_TEXTS.en.button);
      expect(MEMBER_ANNOUNCEMENT_TEXTS[l].send, l).not.toBe(MEMBER_ANNOUNCEMENT_TEXTS.en.send);
    }
  });
  it("interpolates and pluralises", () => {
    expect(memberAnnouncementText("en", "willReach", { count: 1 })).toBe("Will reach 1 member");
    expect(memberAnnouncementText("en", "willReach", { count: 42 })).toBe("Will reach 42 members");
    expect(memberAnnouncementText("de", "quotaLeftWeek", { left: 3, limit: 5 })).toBe("Noch 3 von 5 diese Woche");
    expect(memberAnnouncementText("fr", "willReach", { count: 1000000 })).toBe("Touchera 1000000 membres");
  });
});
