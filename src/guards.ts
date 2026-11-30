import { parseMicrochip, type MicrochipProblem } from "./microchip.js";
import { parseUeln, type UelnProblem } from "./ueln.js";

/** `true` when the value is a well-formed ISO 11784 microchip. */
export function isMicrochip(value: string): boolean {
  return parseMicrochip(value).valid;
}

/** `true` when the value looks like a well-formed UELN (format only). */
export function isUeln(value: string): boolean {
  return parseUeln(value).looksLikeUeln;
}

const MICROCHIP_MESSAGES: Record<MicrochipProblem, (digitsOff?: number) => string> = {
  length: (d = 0) =>
    d > 0
      ? `A microchip has 15 digits; ${d} missing.`
      : `A microchip has 15 digits; ${-d} too many.`,
  "non-numeric": () => "A microchip contains digits only. Is this a passport number?",
  "impossible-prefix": () => "The first three digits are not a valid country or manufacturer code.",
  repeated: () => "Fifteen identical digits are not a real microchip code.",
};

/**
 * Validator in the shape form libraries expect: returns an error message, or
 * `null` when the value is fine. Works as a Zod `.refine`, a react-hook-form
 * `validate`, or by hand. Empty input is `null`: pair it with a "required" rule.
 */
export function microchipError(value: string): string | null {
  if (!value.trim()) return null;
  const r = parseMicrochip(value);
  if (r.valid || !r.problem) return null;
  return MICROCHIP_MESSAGES[r.problem](r.digitsOff);
}

const UELN_MESSAGES: Record<UelnProblem, (charsOff?: number) => string> = {
  length: (d = 0) =>
    d > 0
      ? `A UELN has 15 characters; ${d} missing.`
      : `A UELN has 15 characters; ${-d} too many.`,
  "country-not-numeric": () => "A UELN starts with a 3-digit country code (e.g. 620).",
};

/** Same contract as {@link microchipError}, for UELNs. Format only, never registry-based. */
export function uelnError(value: string): string | null {
  if (!value.trim()) return null;
  const r = parseUeln(value);
  if (r.looksLikeUeln || !r.problem) return null;
  return UELN_MESSAGES[r.problem](r.charsOff);
}
