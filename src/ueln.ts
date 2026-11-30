/**
 * UELN - Universal Equine Life Number.
 *
 * The unique, lifelong identifier of an equine, agreed between stud-book
 * organisations and federations and required in the EU equine identification
 * document (Implementing Regulations (EU) 2015/262, replaced by 2021/963).
 *
 * Format: **fifteen characters in three blocks**
 *
 * ```
 *   620  003  004471234
 *   └┬┘  └┬┘  └───┬───┘
 *    │    │       └── 9 characters: the animal's number in that database
 *    │    └────────── 3 characters: the database / stud-book code
 *    └─────────────── 3 digits: country, ISO 3166-1 numeric
 * ```
 *
 * ## What this module will not do
 *
 * It never *rejects* a number on the strength of a registry lookup. Horses
 * born before UELN was required carry other, perfectly valid numbers, and the
 * list of database codes is a snapshot that grows. "Unknown" is never
 * "invalid". Pass your own `registry` (code `"620003"` -> organisation name)
 * to get the organisation back; the package ships no registry data.
 */

/** Fifteen characters: 3 country + 3 database + 9 animal. */
export const UELN_LENGTH = 15;

export type UelnProblem = "length" | "country-not-numeric";

export interface UelnReading {
  /** Letters and digits only, upper-case. */
  clean: string;
  /** Looks like a complete, well-formed UELN. */
  looksLikeUeln: boolean;
  /** What is off with the format; `null` if it looks fine or input is empty. */
  problem: UelnProblem | null;
  /** Characters missing (positive) or extra (negative). Only with `length`. */
  charsOff?: number;
  /** Country block (3 digits), when well formed. */
  countryCode?: string;
  /** Database / stud-book block (3 characters). */
  databaseCode?: string;
  /** The nine-character animal number. */
  animalNumber?: string;
  /** Organisation for `country+database`, if a registry was supplied and knows it. */
  organisation?: string;
}

export interface ParseUelnOptions {
  /** Map of six-character `country+database` codes to organisation names. */
  registry?: Readonly<Record<string, string>>;
}

/** Strip separators: UELNs are usually printed as `620 003 004471234`. */
export function cleanUeln(value: string): string {
  return value.replace(/[^0-9A-Za-z]/g, "").toUpperCase();
}

export function parseUeln(value: string, options: ParseUelnOptions = {}): UelnReading {
  const clean = cleanUeln(value);

  if (clean.length === 0) {
    return { clean, looksLikeUeln: false, problem: null };
  }

  if (clean.length !== UELN_LENGTH) {
    return {
      clean,
      looksLikeUeln: false,
      problem: "length",
      charsOff: UELN_LENGTH - clean.length,
    };
  }

  const countryCode = clean.slice(0, 3);
  if (!/^\d{3}$/.test(countryCode)) {
    return { clean, looksLikeUeln: false, problem: "country-not-numeric" };
  }

  return {
    clean,
    looksLikeUeln: true,
    problem: null,
    countryCode,
    databaseCode: clean.slice(3, 6),
    animalNumber: clean.slice(6),
    organisation: options.registry?.[clean.slice(0, 6)],
  };
}
