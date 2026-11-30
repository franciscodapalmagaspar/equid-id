/**
 * Equine microchips under ISO 11784 / 11785.
 *
 * What the standard fixes (so these rules invent nothing):
 *
 * - ISO 11784 defines the code structure: the identification field is **15
 *   decimal digits**. Not 14, not 16, no letters.
 * - The **first three digits** are the country code: either the ISO 3166-1
 *   numeric code (620 Portugal, 724 Spain, 250 France, 276 Germany, 380
 *   Italy, 826 United Kingdom), or the **900-999** range that ICAR reserves
 *   for manufacturers (chips with no country assigned).
 * - ISO 11785 defines the transmission protocol and adds no constraint on the
 *   number.
 *
 * What this module does NOT do: tell you whether the chip exists. That needs a
 * reader or a national database (SIRE in France, SIRE/DGAV in Portugal). It
 * catches typos: a digit too many or too few, or a passport number pasted
 * into the chip field.
 *
 * Design rule: rejecting a valid number costs a user a listing; letting an
 * unlikely one through costs nothing. So unknown country codes are *valid*.
 */

/** An ISO 11784 identification code has exactly fifteen digits. */
export const MICROCHIP_DIGITS = 15;

/** Lowest numeric ISO 3166-1 code (004, Afghanistan). 000-003 are always typos. */
const LOWEST_COUNTRY_CODE = 4;

/** First code of the range ICAR reserves for manufacturers. */
const FIRST_MANUFACTURER_CODE = 900;

/** Countries where the horses you meet in practice come from. Not exhaustive. */
const KNOWN_COUNTRIES: Readonly<Record<number, string>> = {
  56: "Belgium",
  76: "Brazil",
  124: "Canada",
  250: "France",
  276: "Germany",
  372: "Ireland",
  380: "Italy",
  528: "Netherlands",
  620: "Portugal",
  724: "Spain",
  752: "Sweden",
  756: "Switzerland",
  826: "United Kingdom",
  840: "United States",
};

export type MicrochipOrigin =
  /** `country` is only filled for codes in the table above; not knowing a
   *  code does not make it invalid. */
  | { kind: "country"; code: number; country: string | null }
  | { kind: "manufacturer"; code: number };

export type MicrochipProblem = "length" | "non-numeric" | "impossible-prefix" | "repeated";

export interface MicrochipReading {
  /** Digits only, without spaces or dots. */
  normalized: string;
  valid: boolean;
  problem?: MicrochipProblem;
  /** Digits missing (positive) or extra (negative). Only with `length`. */
  digitsOff?: number;
  origin?: MicrochipOrigin;
}

/** Strip everything that is not a digit (spaces, dots, dashes from copy-paste). */
export function normalizeMicrochip(value: string): string {
  return value.replace(/\D/g, "");
}

/** What the first three digits say about the chip's origin. */
export function microchipOrigin(prefix: number): MicrochipOrigin {
  if (prefix >= FIRST_MANUFACTURER_CODE) return { kind: "manufacturer", code: prefix };
  return { kind: "country", code: prefix, country: KNOWN_COUNTRIES[prefix] ?? null };
}

/** Reads a microchip. Always returns a reading, never throws. */
export function parseMicrochip(value: string): MicrochipReading {
  const raw = value.trim();
  const normalized = normalizeMicrochip(raw);

  // A letter in the middle is not a separator: it means some other number was
  // typed, e.g. a passport number.
  if (/[^\d\s.\-/]/.test(raw)) {
    return { normalized, valid: false, problem: "non-numeric" };
  }

  if (normalized.length !== MICROCHIP_DIGITS) {
    return {
      normalized,
      valid: false,
      problem: "length",
      digitsOff: MICROCHIP_DIGITS - normalized.length,
    };
  }

  // Fifteen identical digits are a stuck key, not a code.
  if (/^(\d)\1{14}$/.test(normalized)) {
    return { normalized, valid: false, problem: "repeated" };
  }

  const prefix = Number(normalized.slice(0, 3));
  if (prefix < LOWEST_COUNTRY_CODE) {
    return { normalized, valid: false, problem: "impossible-prefix" };
  }

  return { normalized, valid: true, origin: microchipOrigin(prefix) };
}
