import { describe, it, expect } from "vitest";
import {
  parseMicrochip,
  normalizeMicrochip,
  microchipOrigin,
  MICROCHIP_DIGITS,
  parseUeln,
  cleanUeln,
  UELN_LENGTH,
  PASSPORT_LABELS,
} from "../src/index.js";

describe("ISO 11784/11785 microchip", () => {
  it("accepts a Portuguese 15-digit chip and reports its origin", () => {
    const chip = parseMicrochip("620098100123456");
    expect(chip.valid).toBe(true);
    expect(chip.origin).toEqual({ kind: "country", code: 620, country: "Portugal" });
  });

  it("treats 900-999 as manufacturer codes, not countries", () => {
    expect(parseMicrochip("941000012345678").origin).toEqual({ kind: "manufacturer", code: 941 });
  });

  it("does not reject a country code it does not know", () => {
    const chip = parseMicrochip("442000012345678");
    expect(chip.valid).toBe(true);
    expect(chip.origin).toEqual({ kind: "country", code: 442, country: null });
  });

  it("says how many digits are missing or extra", () => {
    expect(parseMicrochip("62009810012345")).toMatchObject({ valid: false, problem: "length", digitsOff: 1 });
    expect(parseMicrochip("6200981001234567")).toMatchObject({ valid: false, problem: "length", digitsOff: -1 });
  });

  it("accepts copy-paste separators", () => {
    expect(parseMicrochip("620 098 100 123 456").valid).toBe(true);
    expect(parseMicrochip("620.098.100.123.456").valid).toBe(true);
    expect(normalizeMicrochip("620-098 100/123.456")).toBe("620098100123456");
  });

  it("flags letters as a different kind of number", () => {
    expect(parseMicrochip("620A98100123456")).toMatchObject({ valid: false, problem: "non-numeric" });
  });

  it("flags a stuck key and impossible prefixes", () => {
    expect(parseMicrochip("111111111111111")).toMatchObject({ valid: false, problem: "repeated" });
    expect(parseMicrochip("003098100123456")).toMatchObject({ valid: false, problem: "impossible-prefix" });
  });

  it("exposes the constant and the origin helper", () => {
    expect(MICROCHIP_DIGITS).toBe(15);
    expect(microchipOrigin(724)).toEqual({ kind: "country", code: 724, country: "Spain" });
  });
});

describe("UELN", () => {
  it("splits a well-formed UELN into its three blocks", () => {
    const r = parseUeln("620 003 004471234");
    expect(r).toMatchObject({
      looksLikeUeln: true,
      problem: null,
      countryCode: "620",
      databaseCode: "003",
      animalNumber: "004471234",
    });
    expect(r.organisation).toBeUndefined();
  });

  it("looks up the organisation only when a registry is supplied", () => {
    const registry = { "620003": "Example stud-book" };
    expect(parseUeln("620003004471234", { registry }).organisation).toBe("Example stud-book");
    expect(parseUeln("620999004471234", { registry }).organisation).toBeUndefined();
    expect(parseUeln("620999004471234", { registry }).looksLikeUeln).toBe(true);
  });

  it("reports length problems with the signed difference", () => {
    expect(parseUeln("62000300447123")).toMatchObject({ looksLikeUeln: false, problem: "length", charsOff: 1 });
    expect(parseUeln("620003004471234X")).toMatchObject({ problem: "length", charsOff: -1 });
  });

  it("requires a numeric country block", () => {
    expect(parseUeln("PT0003004471234")).toMatchObject({ looksLikeUeln: false, problem: "country-not-numeric" });
  });

  it("returns no problem for empty input", () => {
    expect(parseUeln("  ")).toMatchObject({ looksLikeUeln: false, problem: null });
    expect(UELN_LENGTH).toBe(15);
    expect(cleanUeln("620-003-004471234")).toBe("620003004471234");
  });
});

describe("passport labels", () => {
  it("covers Annex II with English and Portuguese labels on every row", () => {
    expect(PASSPORT_LABELS.length).toBeGreaterThan(50);
    for (const l of PASSPORT_LABELS) {
      expect(l.en.length).toBeGreaterThan(0);
      expect(l.pt.length).toBeGreaterThan(0);
      expect(l.annexRef).toMatch(/^Sections? /);
    }
  });
});

import { isMicrochip, isUeln, microchipError, uelnError } from "../src/index.js";

describe("guards and form validators", () => {
  it("boolean guards", () => {
    expect(isMicrochip("620098100123456")).toBe(true);
    expect(isMicrochip("123")).toBe(false);
    expect(isUeln("620003004471234")).toBe(true);
    expect(isUeln("620003")).toBe(false);
  });

  it("microchipError gives human messages and null when fine or empty", () => {
    expect(microchipError("")).toBeNull();
    expect(microchipError("620098100123456")).toBeNull();
    expect(microchipError("62009810012345")).toBe("A microchip has 15 digits; 1 missing.");
    expect(microchipError("6200981001234567")).toBe("A microchip has 15 digits; 1 too many.");
    expect(microchipError("620A98100123456")).toMatch(/passport/);
    expect(microchipError("111111111111111")).toMatch(/identical/);
    expect(microchipError("003098100123456")).toMatch(/country or manufacturer/);
  });

  it("uelnError gives human messages and null when fine or empty", () => {
    expect(uelnError("")).toBeNull();
    expect(uelnError("620003004471234")).toBeNull();
    expect(uelnError("62000300447123")).toBe("A UELN has 15 characters; 1 missing.");
    expect(uelnError("PT0003004471234")).toMatch(/country code/);
  });
});
