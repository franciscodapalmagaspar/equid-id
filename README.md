# equid-id

Zero-dependency TypeScript helpers for **equine identification**: ISO 11784/11785 microchips, UELN parsing, and the labels printed in the EU equine passport.

Extracted from [Portal Lusitano](https://github.com/portalusitano/portal-lusitano), a platform for the Lusitano horse community, where these rules validate listing forms. Every rule here comes from a published standard or regulation, and nothing is guessed.

```bash
npm install equid-id
```

ESM and CommonJS, zero dependencies, fully typed.

## Microchip (ISO 11784/11785)

```ts
import { parseMicrochip } from "equid-id";

parseMicrochip("620 098 100 123 456");
// { normalized: "620098100123456", valid: true,
//   origin: { kind: "country", code: 620, country: "Portugal" } }

parseMicrochip("62009810012345");
// { valid: false, problem: "length", digitsOff: 1 }   // one digit missing
```

Catches the typos that happen in practice: wrong length (with how many digits are off), letters (a passport number pasted into the chip field), a stuck key (`111111111111111`) and impossible country prefixes. A country code it does not know is still **valid**, because rejecting a real horse over a short table is worse than accepting an unlikely number.

## UELN

```ts
import { parseUeln } from "equid-id";

parseUeln("620 003 004471234");
// { looksLikeUeln: true, countryCode: "620", databaseCode: "003", animalNumber: "004471234" }

// Bring your own registry to resolve the issuing organisation:
parseUeln("620003004471234", { registry: { "620003": "My stud-book" } }).organisation;
```

The parser describes the format and never rejects on a registry lookup: horses born before UELN was required carry other valid numbers, and registries grow. "Unknown" is never "invalid".

## Form validation

```ts
import { microchipError, uelnError, isMicrochip } from "equid-id";

microchipError("62009810012345"); // "A microchip has 15 digits; 1 missing."
microchipError("620098100123456"); // null  (fine)

// Zod:   z.string().refine((v) => !microchipError(v), (v) => ({ message: microchipError(v)! }))
// react-hook-form: { validate: (v) => microchipError(v) ?? true }
```

## EU passport labels

```ts
import { PASSPORT_LABELS } from "equid-id";
// [{ fieldPt: "Sexo", fr: "Sexe:", en: "Sex:", pt: "Sexo:", annexRef: "Section I, Part A, item (1)(b)" }, ...]
```

The labels printed in the equine identification document (Implementing Regulation (EU) 2021/963, Annex II) in French, English and Portuguese, with the Annex reference for each item. Useful for OCR and document-reading pipelines that need to find a field by its printed label. These were transcribed by hand: check the Official Journal before relying on one for anything legally binding.

## Scope and honesty

- It validates **format**, not existence. Whether a chip is registered needs a reader or a national database.
- It ships **no UELN registry data**; supply your own.
- Contributions are welcome, especially more country codes, more languages for the passport labels, and test cases from real documents (anonymised).

## License

MIT © 2026 Francisco Gaspar
